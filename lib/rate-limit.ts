import "server-only";

import { createHash } from "node:crypto";

import { db } from "@/lib/db";

type Limit = { scope: string; id: string; max: number; windowSeconds: number };

/**
 * Contador em janela fixa no MySQL: na Vercel a memória não é compartilhada
 * entre instâncias. Retorna `false` quando o limite foi excedido.
 */
export async function consumeLimit({ scope, id, max, windowSeconds }: Limit) {
  const windowMs = windowSeconds * 1000;
  const now = Date.now();
  const window = Math.floor(now / windowMs);
  const hash = createHash("sha256").update(id).digest("hex").slice(0, 40);
  const key = `${scope}:${hash}:${window}`;
  const expiresAt = new Date((window + 1) * windowMs);

  await db().$executeRaw`
    INSERT INTO \`RateLimit\` (id, count, expiresAt) VALUES (${key}, 1, ${expiresAt})
    ON DUPLICATE KEY UPDATE count = count + 1`;
  const row = await db().rateLimit.findUnique({ where: { id: key } });

  // Limpeza ocasional das janelas vencidas.
  if (Math.random() < 0.02) {
    await db().rateLimit.deleteMany({
      where: { expiresAt: { lt: new Date(now) } },
    });
  }
  return (row?.count ?? 1) <= max;
}

type HeaderSource = Headers | Record<string, string | string[] | undefined>;

export function clientIp(headers: HeaderSource | undefined) {
  const read = (name: string) => {
    if (!headers) return undefined;
    const value =
      headers instanceof Headers ? headers.get(name) : headers[name];
    return Array.isArray(value) ? value[0] : (value ?? undefined);
  };
  // Na Vercel os dois são definidos pela plataforma, não pelo visitante.
  return (
    read("x-real-ip") ??
    read("x-forwarded-for")?.split(",")[0]?.trim() ??
    "desconhecido"
  );
}
