import { z } from "zod";

import { type FormField, lengthLimit, TRACKING_KEYS } from "@/lib/forms/fields";

/** Validação de um envio pelas regras do formulário e conversão em lead. */

export type Answer = { key: string; label: string; text: string };

export const readAnswers = (json: unknown): Answer[] =>
  z
    .array(z.object({ key: z.string(), label: z.string(), text: z.string() }))
    .catch([])
    .parse(json);

type Value = string | number | boolean | string[] | undefined;

const REQUIRED = "Campo obrigatório.";

/** Mensagem do tipo errado, ou "obrigatório" quando o campo não veio. */
const orRequired = (message: string) => ({
  error: (issue: { input?: unknown }) =>
    issue.input === undefined ? REQUIRED : message,
});

/** Formulários HTML mandam vazio como "" e caixas marcadas como "on". */
const clean = (value: unknown) => {
  if (value === null) return undefined;
  return typeof value === "string" ? value.trim() || undefined : value;
};
const toBoolean = (value: unknown) => {
  const input = clean(value);
  if (input === "true" || input === "on" || input === "1") return true;
  return input === undefined || input === "false" || input === "0"
    ? false
    : input;
};
const toNumber = (value: unknown) => {
  const input = clean(value);
  return typeof input === "string" && /^-?\d+(\.\d+)?$/.test(input)
    ? Number(input)
    : input;
};
const toList = (value: unknown) => {
  const input = clean(value);
  const list = typeof input === "string" ? [input] : input;
  return Array.isArray(list) && !list.length ? undefined : list;
};

const isPhone = (value: string) =>
  /^\+?[\d\s().-]+$/.test(value) &&
  /^\d{10,15}$/.test(value.replace(/\D/g, ""));

const isWebUrl = (value: string) =>
  URL.canParse(value) && /^https?:$/.test(new URL(value).protocol);

function stringRule(field: FormField) {
  const text = z.string(orRequired("Deve ser um texto."));
  switch (field.type) {
    case "email":
      return text
        .toLowerCase()
        .max(191, { error: "E-mail longo demais." })
        .pipe(z.email({ error: "E-mail inválido." }));
    case "phone":
      return text
        .max(40, { error: "Telefone longo demais." })
        .refine(isPhone, { error: "Telefone inválido. Inclua o DDD." });
    case "url":
      return text
        .max(1000, { error: "Link longo demais." })
        .refine(isWebUrl, { error: "Link inválido. Comece com https://." });
    case "date":
      return text.pipe(z.iso.date({ error: "Data inválida. Use AAAA-MM-DD." }));
    default: {
      const min = field.min ?? 0;
      const max = field.max ?? lengthLimit(field);
      return text
        .min(min, { error: `Use pelo menos ${min} caracteres.` })
        .max(max, { error: `Use no máximo ${max} caracteres.` });
    }
  }
}

function fieldRule(field: FormField): z.ZodType<Value> {
  const { type, required, min, max } = field;
  const optional = <T extends Value>(rule: z.ZodType<T>) =>
    required ? rule : rule.optional();

  if (type === "checkbox" || type === "consent") {
    const flag = z.boolean({ error: "Deve ser true ou false." });
    return z.preprocess(
      toBoolean,
      required
        ? flag.refine(Boolean, {
            error:
              type === "consent" ? "É preciso aceitar para enviar." : REQUIRED,
          })
        : flag,
    );
  }
  if (type === "number") {
    let rule = z.number(orRequired("Deve ser um número."));
    if (min !== undefined)
      rule = rule.min(min, { error: `O mínimo é ${min}.` });
    if (max !== undefined)
      rule = rule.max(max, { error: `O máximo é ${max}.` });
    return z.preprocess(toNumber, optional(rule));
  }
  if (type === "select" || type === "multiselect") {
    const values = field.options?.map(({ value }) => value) ?? [];
    const option = z.enum(values, orRequired("Opção inválida."));
    return type === "select"
      ? z.preprocess(clean, optional(option))
      : z.preprocess(
          toList,
          optional(
            z
              .array(option, orRequired("Deve ser uma lista."))
              .max(values.length, { error: "Há opções repetidas." })
              .refine((list) => new Set(list).size === list.length, {
                error: "Há opções repetidas.",
              }),
          ),
        );
  }
  return z.preprocess(clean, optional(stringRule(field)));
}

const trackingLimit = (key: string) => (key === "page_url" ? 1000 : 191);

/** UTM longa ou estranha é cortada ou ignorada: não vale perder o lead. */
const trackingRule = (key: string) =>
  z
    .unknown()
    .transform((value) =>
      typeof value === "string"
        ? value.trim().slice(0, trackingLimit(key)) || null
        : null,
    );

/** O primeiro e-mail e o primeiro telefone são o contato do lead. */
const contactFields = (fields: FormField[]) => ({
  email: fields.find(({ type }) => type === "email"),
  phone: fields.find(({ type }) => type === "phone"),
});

/** Campo próprio, sem coluna no lead. Serve de filtro sobre a lista toda. */
export const isAnswerField = (
  field: FormField,
  _index: number,
  fields: FormField[],
) => {
  const { email, phone } = contactFields(fields);
  return (
    !field.column &&
    field.type !== "consent" &&
    field !== email &&
    field !== phone
  );
};

export type SubmissionError = { path: string; message: string };

type LeadData = {
  name: string | null;
  email: string | null;
  phone: string | null;
  city: string | null;
  message: string | null;
  pageUrl: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  consent: boolean;
  answers: Answer[];
};

export type Submission =
  | { ok: true; lead: LeadData }
  | { ok: false; errors: SubmissionError[] };

export function parseSubmission(
  fields: FormField[],
  input: unknown,
): Submission {
  const schema = z.strictObject(
    Object.fromEntries(fields.map((field) => [field.key, fieldRule(field)])),
  );
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return {
      ok: false,
      errors: [{ path: "", message: "Envie um objeto com os campos." }],
    };
  }

  const answersInput: Record<string, unknown> = { ...input };
  const tracking: Record<string, string | null> = {};
  for (const key of TRACKING_KEYS) {
    tracking[key] = trackingRule(key).parse(answersInput[key]);
    delete answersInput[key];
  }

  const parsed = schema.safeParse(answersInput);
  if (!parsed.success) {
    return { ok: false, errors: parsed.error.issues.flatMap(toErrors) };
  }
  return toLead(fields, parsed.data as Record<string, Value>, tracking);
}

function toErrors(issue: z.core.$ZodIssue): SubmissionError[] {
  if (issue.code === "unrecognized_keys") {
    return issue.keys.map((key) => ({
      path: key,
      message: "Este campo não existe no formulário.",
    }));
  }
  return [{ path: String(issue.path[0] ?? ""), message: issue.message }];
}

function toLead(
  fields: FormField[],
  values: Record<string, Value>,
  tracking: Record<string, string | null>,
): Submission {
  const contact = contactFields(fields);
  const text = (field?: FormField) =>
    field ? ((values[field.key] as string | undefined) ?? null) : null;
  const column = (name: FormField["column"]) =>
    text(fields.find((field) => field.column === name));

  const email = text(contact.email);
  const phone = text(contact.phone);
  if (!email && !phone) {
    const field = contact.email ?? contact.phone;
    return {
      ok: false,
      errors: [
        { path: field?.key ?? "", message: "Informe e-mail ou telefone." },
      ],
    };
  }

  return {
    ok: true,
    lead: {
      name: column("name"),
      email,
      phone,
      city: column("city"),
      message: column("message"),
      pageUrl: tracking.page_url,
      utmSource: tracking.utm_source,
      utmMedium: tracking.utm_medium,
      utmCampaign: tracking.utm_campaign,
      utmContent: tracking.utm_content,
      utmTerm: tracking.utm_term,
      consent: fields.some(
        ({ type, key }) => type === "consent" && values[key] === true,
      ),
      answers: fields.filter(isAnswerField).flatMap((field) => {
        const value = values[field.key];
        return value === undefined
          ? []
          : [
              {
                key: field.key,
                label: field.label,
                text: display(field, value),
              },
            ];
      }),
    },
  };
}

/** Texto para ler no painel, fiel ao formulário no momento do envio. */
function display(field: FormField, value: NonNullable<Value>) {
  if (typeof value === "boolean") return value ? "Sim" : "Não";
  if (typeof value === "number") {
    return value.toLocaleString("pt-BR", { maximumFractionDigits: 10 });
  }
  const optionLabel = (option: string) =>
    field.options?.find((item) => item.value === option)?.label ?? option;
  if (Array.isArray(value)) return value.map(optionLabel).join(", ");
  if (field.type === "select") return optionLabel(value);
  if (field.type === "date") return value.split("-").reverse().join("/");
  return value;
}

/** Corpo de exemplo que passa na validação do próprio formulário. */
export function exampleBody(fields: FormField[]) {
  const example = (field: FormField): Value => {
    switch (field.type) {
      case "email":
        return "maria@exemplo.com";
      case "phone":
        return "+55 21 99999-0000";
      case "number":
        return field.min ?? Math.min(1, field.max ?? 1);
      case "date":
        return "2026-12-31";
      case "url":
        return "https://exemplo.com";
      case "select":
        return field.options?.[0]?.value;
      case "multiselect":
        return field.options?.slice(0, 2).map(({ value }) => value);
      case "checkbox":
      case "consent":
        return true;
      default: {
        const samples = { name: "Maria Silva", city: "Niterói/RJ" };
        const sample =
          field.column === "name" || field.column === "city"
            ? samples[field.column]
            : "Texto";
        return sample
          .padEnd(field.min ?? 0, " exemplo")
          .slice(0, field.max)
          .trim()
          .padEnd(field.min ?? 0, "x");
      }
    }
  };
  return {
    ...Object.fromEntries(fields.map((field) => [field.key, example(field)])),
    utm_source: "instagram",
  };
}
