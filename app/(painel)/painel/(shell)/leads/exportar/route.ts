import type { NextRequest } from "next/server";

import { leadStatuses } from "@/components/painel/lead-status";
import { requireAdmin } from "@/lib/auth/dal";
import { csvRow } from "@/lib/csv";
import { db } from "@/lib/db";
import { readFields } from "@/lib/forms/fields";
import {
  type Answer,
  isAnswerField,
  readAnswers,
} from "@/lib/forms/submission";
import { formatDateTime, toIsoDay } from "@/lib/painel/format";
import { leadWhere, readLeadFilters } from "@/lib/painel/lead-filters";

const BATCH = 500;

const HEADER = [
  "Recebido em",
  "Campanha",
  "Formulário",
  "Nome",
  "E-mail",
  "Telefone",
  "Cidade",
  "Mensagem",
  "Status",
  "Anotações",
  "Consentimento em",
  "Página",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

type Column = {
  label: string;
  read: (answers: Answer[]) => string | undefined;
};

/**
 * Filtrando por formulário, cada campo próprio vira uma coluna. Sem filtro os
 * formulários se misturam, então as respostas vão juntas em uma só.
 */
async function answerColumns(formId: string): Promise<Column[]> {
  const form = formId
    ? await db().form.findUnique({ where: { id: formId } })
    : null;
  if (!form) {
    return [
      {
        label: "Respostas",
        read: (answers) =>
          answers.map(({ label, text }) => `${label}: ${text}`).join(" | "),
      },
    ];
  }
  const fields = readFields(form.fields).filter(isAnswerField);
  const known = new Set(fields.map(({ key }) => key));
  return [
    ...fields.map(({ key, label }) => ({
      label,
      read: (answers: Answer[]) =>
        answers.find((answer) => answer.key === key)?.text,
    })),
    // Respostas de campos que já saíram do formulário não podem sumir.
    {
      label: "Campos antigos",
      read: (answers) =>
        answers
          .filter(({ key }) => !known.has(key))
          .map(({ label, text }) => `${label}: ${text}`)
          .join(" | "),
    },
  ];
}

/** Em lotes, para não carregar todos os leads na memória. */
export async function GET(request: NextRequest) {
  await requireAdmin();
  const filters = readLeadFilters(
    Object.fromEntries(request.nextUrl.searchParams),
  );
  const where = leadWhere(filters);
  const columns = await answerColumns(filters.formulario);
  const encoder = new TextEncoder();
  let cursor: string | undefined;
  let first = true;

  const stream = new ReadableStream({
    async pull(controller) {
      const leads = await db().lead.findMany({
        where,
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        take: BATCH,
        ...(cursor && { cursor: { id: cursor }, skip: 1 }),
        include: {
          campaign: { select: { name: true } },
          form: { select: { name: true } },
        },
      });
      // O BOM faz o Excel reconhecer os acentos.
      let text = first
        ? `\uFEFF${csvRow([...HEADER, ...columns.map(({ label }) => label)])}`
        : "";
      first = false;
      for (const lead of leads) {
        const answers = readAnswers(lead.answers);
        text += csvRow([
          formatDateTime(lead.createdAt),
          lead.campaign.name,
          lead.form.name,
          lead.name,
          lead.email,
          lead.phone,
          lead.city,
          lead.message,
          leadStatuses[lead.status].label,
          lead.notes,
          lead.consentAt && formatDateTime(lead.consentAt),
          lead.pageUrl,
          lead.utmSource,
          lead.utmMedium,
          lead.utmCampaign,
          lead.utmContent,
          lead.utmTerm,
          ...columns.map(({ read }) => read(answers)),
        ]);
      }
      if (text) controller.enqueue(encoder.encode(text));
      cursor = leads.at(-1)?.id;
      if (leads.length < BATCH) controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-${toIsoDay(new Date())}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
