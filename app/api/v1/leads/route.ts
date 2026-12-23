import { hashApiKey, readBearerKey } from "@/lib/api-keys";
import { db } from "@/lib/db";
import { readFields } from "@/lib/forms/fields";
import { parseSubmission } from "@/lib/forms/submission";
import { clientIp, consumeLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 32 * 1024;

/**
 * O preflight não traz a chave, então não dá para saber a campanha nele. A
 * origem é conferida no POST, antes de gravar qualquer coisa. Não há cookies
 * envolvidos, por isso `*` é seguro aqui.
 */
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type",
  "Access-Control-Max-Age": "86400",
};

const reply = (status: number, body: unknown, headers = {}) =>
  Response.json(body, {
    status,
    headers: { ...cors, "Cache-Control": "no-store", ...headers },
  });

const fail = (status: number, code: string, message: string, extra = {}) =>
  reply(
    status,
    { error: { code, message, ...extra } },
    status === 429 ? { "Retry-After": "60" } : {},
  );

const tooMany = () =>
  fail(429, "rate_limited", "Muitas requisições. Tente de novo em um minuto.");

/** Lê o corpo sem passar do limite, mesmo sem Content-Length. */
async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return Buffer.concat(chunks).toString("utf8");
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: cors });
}

export async function POST(request: Request) {
  try {
    return await createLead(request);
  } catch (error) {
    // Só o erro: o corpo tem dados pessoais e não deve ir para o log.
    console.error("[api/leads]", error);
    return fail(500, "internal_error", "Erro interno. Tente novamente.");
  }
}

async function createLead(request: Request) {
  const ip = clientIp(request.headers);
  const key = readBearerKey(request.headers.get("authorization"));
  const apiKey = key
    ? await db().apiKey.findUnique({
        where: { keyHash: hashApiKey(key) },
        include: { form: { include: { campaign: true } } },
      })
    : null;

  if (!apiKey || apiKey.revokedAt) {
    const allowed = await consumeLimit({
      scope: "api-invalida",
      id: ip,
      max: 30,
      windowSeconds: 60,
    });
    return allowed
      ? fail(401, "invalid_key", "Chave de API ausente, inválida ou revogada.")
      : tooMany();
  }

  const { form } = apiKey;
  const { campaign } = form;
  if (campaign.archivedAt) {
    return fail(403, "campaign_archived", "Esta campanha está arquivada.");
  }

  // Só navegadores enviam Origin; chamadas do servidor passam direto.
  const origin = request.headers.get("origin");
  if (origin) {
    const allowed = campaign.allowedOrigins;
    if (!Array.isArray(allowed) || !allowed.includes(origin)) {
      return fail(
        403,
        "origin_not_allowed",
        "Origem não cadastrada nesta campanha.",
      );
    }
    // Por IP só no navegador: um servidor envia todos os leads do mesmo IP.
    const withinIp = await consumeLimit({
      scope: "api-ip",
      id: `${apiKey.id}|${ip}`,
      max: 10,
      windowSeconds: 60,
    });
    if (!withinIp) return tooMany();
  }

  const withinKey = await consumeLimit({
    scope: "api-chave",
    id: apiKey.id,
    max: 120,
    windowSeconds: 60,
  });
  if (!withinKey) return tooMany();

  const text = await readBody(request);
  if (text === null) {
    return fail(413, "body_too_large", "O corpo passa de 32 KB.");
  }

  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return fail(400, "invalid_json", "O corpo não é um JSON válido.");
  }

  const result = parseSubmission(readFields(form.fields), json);
  if (!result.ok) {
    return fail(400, "validation_error", "Dados inválidos.", {
      fields: result.errors,
    });
  }

  const now = new Date();
  const { consent, ...data } = result.lead;
  const lead = await db().lead.create({
    data: {
      ...data,
      campaignId: campaign.id,
      formId: form.id,
      consentAt: consent ? now : null,
    },
    select: { id: true },
  });

  // Uma escrita por minuto basta para mostrar o último uso.
  if (!apiKey.lastUsedAt || now.getTime() - +apiKey.lastUsedAt > 60_000) {
    await db().apiKey.update({
      where: { id: apiKey.id },
      data: { lastUsedAt: now },
    });
  }
  return reply(201, { id: lead.id });
}
