import { z } from "zod";

/**
 * Campos de um formulário de campanha: tipos disponíveis, formato gravado no
 * banco e a conversão do que a pessoa preenche no editor do painel.
 */

export const fieldTypes = {
  text: { label: "Texto curto", range: "length", limit: 500 },
  textarea: { label: "Texto longo", range: "length", limit: 5000 },
  email: { label: "E-mail", range: null, limit: 191 },
  phone: { label: "Telefone / WhatsApp", range: null, limit: 40 },
  number: { label: "Número", range: "value", limit: 0 },
  date: { label: "Data", range: null, limit: 0 },
  url: { label: "Link", range: null, limit: 1000 },
  select: { label: "Lista (uma opção)", range: null, limit: 0 },
  multiselect: { label: "Lista (várias opções)", range: null, limit: 0 },
  checkbox: { label: "Caixa de marcar", range: null, limit: 0 },
  consent: { label: "Consentimento (LGPD)", range: null, limit: 0 },
} as const;

export type FieldType = keyof typeof fieldTypes;

/** Colunas do lead que um campo de texto pode preencher. */
export const fieldColumns = {
  name: { label: "Nome da pessoa", limit: 160 },
  city: { label: "Cidade", limit: 120 },
  message: { label: "Mensagem", limit: 5000 },
} as const;

export type FieldColumn = keyof typeof fieldColumns;

const typeSchema = z.enum(Object.keys(fieldTypes) as [FieldType]);
const columnSchema = z.enum(Object.keys(fieldColumns) as [FieldColumn]);

export const hasOptions = (type: string) =>
  type === "select" || type === "multiselect";
export const hasColumn = (type: string) =>
  type === "text" || type === "textarea";

/** Aceitos em qualquer formulário, sem precisar criar um campo. */
export const TRACKING_KEYS = [
  "page_url",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

const RESERVED = new Set<string>([...TRACKING_KEYS, "constructor"]);
const KEY = /^[a-z][a-z0-9_]{0,39}$/;

export const MAX_FIELDS = 40;

const storedFieldSchema = z.object({
  key: z.string(),
  label: z.string(),
  type: typeSchema,
  required: z.boolean(),
  column: columnSchema.optional(),
  options: z
    .array(z.object({ value: z.string(), label: z.string() }))
    .optional(),
  min: z.number().optional(),
  max: z.number().optional(),
});

export type FormField = z.infer<typeof storedFieldSchema>;

export const readFields = (json: unknown): FormField[] =>
  z.array(storedFieldSchema).parse(json);

/** Limite de letras do campo, respeitando o tamanho da coluna do lead. */
export const lengthLimit = ({
  type,
  column,
}: Pick<FormField, "type" | "column">) =>
  Math.min(
    fieldTypes[type].limit,
    column ? fieldColumns[column].limit : Number.POSITIVE_INFINITY,
  );

const stripAccents = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** "Cargo que pretende" vira "cargo_que_pretende". */
export const keyFromLabel = (label: string) =>
  stripAccents(label)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^[^a-z]+|_+$/g, "")
    .slice(0, 40);

/** Uma opção por linha: `valor = Rótulo`, ou só o rótulo. */
export function parseOptions(text: string) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const at = line.indexOf("=");
      const value = (at < 0 ? line : line.slice(0, at)).trim();
      const label = (at < 0 ? line : line.slice(at + 1)).trim();
      return { value, label: label || value };
    });
}

const formatOptions = (options: FormField["options"] = []) =>
  options
    .map(({ value, label }) =>
      value === label ? value : `${value} = ${label}`,
    )
    .join("\n");

/** Um campo como aparece no editor: tudo texto, como nos inputs. */
const editorFieldSchema = z.object({
  label: z
    .string()
    .trim()
    .min(1, { error: "Informe o rótulo." })
    .max(200, { error: "Use no máximo 200 caracteres." }),
  key: z
    .string()
    .trim()
    .regex(KEY, {
      error: "Use letras minúsculas, números e _, começando por letra.",
    })
    .refine((key) => !RESERVED.has(key), { error: "Este nome é reservado." }),
  type: typeSchema,
  required: z.boolean(),
  column: z.union([columnSchema, z.literal("")]),
  options: z.string().max(10_000),
  min: z.string().trim(),
  max: z.string().trim(),
});

export type EditorField = z.input<typeof editorFieldSchema>;

export const newField = (change: Partial<EditorField> = {}): EditorField => ({
  label: "",
  key: "",
  type: "text",
  required: false,
  column: "",
  options: "",
  min: "",
  max: "",
  ...change,
});

/** Ponto de partida de um formulário novo. */
export const defaultFields = (): EditorField[] => [
  newField({ label: "Nome", key: "nome", required: true, column: "name" }),
  newField({ label: "E-mail", key: "email", type: "email", required: true }),
  newField({
    label: "WhatsApp",
    key: "whatsapp",
    type: "phone",
    required: true,
  }),
  newField({
    label: "Aceito receber contato e concordo com a Política de Privacidade",
    key: "consentimento",
    type: "consent",
    required: true,
  }),
];

export const toEditorFields = (fields: FormField[]): EditorField[] =>
  fields.map((field) =>
    newField({
      ...field,
      column: field.column ?? "",
      options: formatOptions(field.options),
      min: field.min?.toString() ?? "",
      max: field.max?.toString() ?? "",
    }),
  );

export const editorFieldsSchema = z
  .array(editorFieldSchema)
  .min(1, { error: "Adicione pelo menos um campo." })
  .max(MAX_FIELDS, { error: `Use no máximo ${MAX_FIELDS} campos.` })
  .superRefine((fields, ctx) => {
    const seen = { key: new Set<string>(), column: new Set<string>() };
    fields.forEach((field, i) => {
      const fail = (name: keyof EditorField, message: string) =>
        ctx.addIssue({ code: "custom", path: [i, name], message });

      if (seen.key.has(field.key))
        fail("key", "Já existe um campo com este nome.");
      seen.key.add(field.key);

      const column = hasColumn(field.type) && field.column;
      if (column) {
        if (seen.column.has(column)) {
          fail("column", "Outro campo já preenche este dado do lead.");
        }
        seen.column.add(column);
      }

      if (hasOptions(field.type)) checkOptions(field.options, fail);
      checkRange(field, fail);
    });

    if (!fields.some(({ type }) => type === "email" || type === "phone")) {
      ctx.addIssue({
        code: "custom",
        path: [],
        message: "Inclua um campo de e-mail ou telefone para contatar o lead.",
      });
    }
    if (fields.filter(({ type }) => type === "consent").length > 1) {
      ctx.addIssue({
        code: "custom",
        path: [],
        message: "Use só um campo de consentimento.",
      });
    }
  });

type Fail = (name: keyof EditorField, message: string) => void;

function checkOptions(text: string, fail: Fail) {
  const values = parseOptions(text).map(({ value }) => value);
  if (!values.length) fail("options", "Informe pelo menos uma opção.");
  else if (values.length > 200) fail("options", "Use no máximo 200 opções.");
  else if (values.includes("")) fail("options", "Há uma opção sem valor.");
  else if (new Set(values).size !== values.length) {
    fail("options", "Há opções repetidas.");
  }
}

function checkRange(field: z.output<typeof editorFieldSchema>, fail: Fail) {
  const { range } = fieldTypes[field.type];
  if (!range) return;
  const read = (name: "min" | "max") => {
    if (!field[name]) return undefined;
    const value = Number(field[name]);
    const valid =
      range === "value"
        ? Number.isFinite(value)
        : Number.isInteger(value) && value > 0;
    if (!valid) fail(name, "Número inválido.");
    return value;
  };
  const min = read("min");
  const max = read("max");
  if (min !== undefined && max !== undefined && min > max) {
    fail("max", "Deve ser maior que o mínimo.");
  }
  if (range === "length") {
    const limit = lengthLimit({
      type: field.type,
      column: field.column || undefined,
    });
    if ((max ?? 0) > limit) fail("max", `O limite deste campo é ${limit}.`);
    else if ((min ?? 0) > limit)
      fail("min", `O limite deste campo é ${limit}.`);
  }
}

/** Do editor para o banco, só com o que vale para cada tipo. */
export const toStoredFields = (
  fields: z.output<typeof editorFieldsSchema>,
): FormField[] =>
  fields.map(({ key, label, type, required, column, options, min, max }) => ({
    key,
    label,
    type,
    required,
    ...(hasColumn(type) && column && { column }),
    ...(hasOptions(type) && { options: parseOptions(options) }),
    ...(fieldTypes[type].range && min && { min: Number(min) }),
    ...(fieldTypes[type].range && max && { max: Number(max) }),
  }));
