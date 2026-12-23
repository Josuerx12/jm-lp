import { z } from "zod";

import { editorFieldsSchema } from "@/lib/forms/fields";

/** Validações compartilhadas entre os formulários e o servidor. */

const requiredText = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, { error: `Informe ${label}.` })
    .max(max, { error: `Use no máximo ${max} caracteres.` });

const email = z
  .string()
  .trim()
  .toLowerCase()
  .max(191)
  .pipe(z.email({ error: "Informe um e-mail válido." }));

const newPassword = z
  .string()
  .min(10, { error: "Use pelo menos 10 caracteres." })
  .max(200, { error: "Senha longa demais." });

export const idSchema = z.string().min(1).max(40);

export const loginSchema = z.object({
  email,
  password: z.string().min(1, { error: "Informe a senha." }).max(200),
});

export const roleSchema = z.enum(["ADMIN", "EDITOR"]);

export const createUserSchema = z.object({
  name: requiredText("o nome", 120),
  email,
  role: roleSchema,
  password: newPassword,
});

export const resetPasswordSchema = z.object({ password: newPassword });

export const changePasswordSchema = z
  .object({
    current: z.string().min(1, { error: "Informe a senha atual." }).max(200),
    password: newPassword,
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    path: ["confirm"],
    error: "As senhas não são iguais.",
  });

/** Aceita uma origem por linha e normaliza para `https://dominio`. */
export function parseOrigins(text: string) {
  const origins = new Set<string>();
  const invalid: string[] = [];
  for (const line of text.split(/[\s,]+/).filter(Boolean)) {
    try {
      const url = new URL(line);
      if (!/^https?:$/.test(url.protocol)) throw new Error("protocolo");
      origins.add(url.origin);
    } catch {
      invalid.push(line);
    }
  }
  return { origins: [...origins], invalid };
}

export const campaignSchema = z.object({
  name: requiredText("o nome", 120),
  origins: z
    .string()
    .max(4000)
    .refine((text) => parseOrigins(text).invalid.length === 0, {
      error: "Use endereços completos, como https://campanha.com.br.",
    }),
});

/** Formulário no editor: vai cru ao servidor, que valida e converte. */
export const formSchema = z.object({
  formName: requiredText("o nome do formulário", 120),
  fields: editorFieldsSchema,
});

export type FormInput = z.input<typeof formSchema>;

/** A campanha nasce com o primeiro formulário. */
export const newCampaignSchema = campaignSchema.extend(formSchema.shape);

export type NewCampaignInput = z.input<typeof newCampaignSchema>;

export const apiKeySchema = z.object({ name: requiredText("um nome", 120) });

export const leadStatusSchema = z.enum([
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "DISCARDED",
]);

export const leadUpdateSchema = z.object({
  status: leadStatusSchema,
  notes: z.string().trim().max(5000, { error: "Anotação longa demais." }),
});

export const folderSchema = z.object({ name: requiredText("o nome", 120) });

const scriptText = z
  .string()
  .max(500_000, { error: "Roteiro longo demais (máximo de 500 mil letras)." });

export const scriptSchema = z.object({
  title: z
    .string()
    .trim()
    .max(160, { error: "Use no máximo 160 caracteres." })
    .transform((title) => title || "Roteiro sem título"),
  text: scriptText,
});

const importedScripts = z.array(scriptSchema).max(500);

export const importScriptsSchema = z.object({
  destination: z.union([
    z.object({ folderId: idSchema }),
    z.object({ newFolder: requiredText("o nome da pasta", 120) }),
  ]),
  scripts: importedScripts.min(1, {
    error: "Selecione pelo menos um roteiro.",
  }),
});

/** Formato do "Copiar backup" do HTML original do cliente. */
export const backupSchema = z.object({
  folders: z
    .array(
      z.object({
        name: z
          .string()
          .trim()
          .transform((name) => name.slice(0, 120) || "Sem nome"),
        scripts: z
          .array(
            z.object({
              title: z
                .string()
                .trim()
                .transform((title) => title.slice(0, 160) || "Sem título"),
              text: scriptText,
            }),
          )
          .max(500),
      }),
    )
    .min(1)
    .max(500),
});
