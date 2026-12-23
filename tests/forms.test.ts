import { describe, expect, it } from "vitest";

import {
  defaultFields,
  type EditorField,
  editorFieldsSchema,
  type FormField,
  keyFromLabel,
  newField,
  toEditorFields,
  toStoredFields,
} from "@/lib/forms/fields";
import { exampleBody, parseSubmission } from "@/lib/forms/submission";

const build = (...fields: EditorField[]) =>
  toStoredFields(editorFieldsSchema.parse(fields));
const editorErrors = (...fields: EditorField[]) =>
  editorFieldsSchema
    .safeParse(fields)
    .error?.issues.map(({ path, message }) => `${path.join(".")}: ${message}`);

/** O formulário real da página do eBook. */
const ebook = build(
  newField({
    label: "Nome",
    key: "nome",
    required: true,
    column: "name",
    min: "2",
    max: "120",
  }),
  newField({
    label: "WhatsApp",
    key: "whatsapp",
    type: "phone",
    required: true,
  }),
  newField({ label: "E-mail", key: "email", type: "email", required: true }),
  newField({
    label: "Cargo que pretende disputar",
    key: "cargo",
    type: "select",
    required: true,
    options: "vereador = Vereador\nprefeito = Prefeito ou vice\nequipe",
  }),
  newField({
    label: "Cidade/UF",
    key: "cidade",
    required: true,
    column: "city",
  }),
  newField({
    label: "Aceite",
    key: "consentimento",
    type: "consent",
    required: true,
  }),
);
const valid = {
  nome: " Ana ",
  whatsapp: "(22) 99999-0000",
  email: "ANA@x.com",
  cargo: "prefeito",
  cidade: "Campos/RJ",
  consentimento: "on",
  utm_source: "ig",
};
const errors = (fields: FormField[], body: unknown) => {
  const result = parseSubmission(fields, body);
  return result.ok
    ? {}
    : Object.fromEntries(result.errors.map((e) => [e.path, e.message]));
};
const contact = newField({ label: "E", key: "email", type: "email" });
const one = (change: Partial<EditorField>) =>
  build(contact, newField({ label: "Campo", key: "c", ...change }));
const accepts = (fields: FormField[], c: unknown) =>
  parseSubmission(fields, { email: "a@b.com", c }).ok;

describe("envio pelo formulário do eBook", () => {
  it("converte em lead", () => {
    expect(parseSubmission(ebook, valid)).toEqual({
      ok: true,
      lead: expect.objectContaining({
        name: "Ana",
        email: "ana@x.com",
        phone: "(22) 99999-0000",
        city: "Campos/RJ",
        message: null,
        utmSource: "ig",
        consent: true,
        answers: [
          {
            key: "cargo",
            label: "Cargo que pretende disputar",
            text: "Prefeito ou vice",
          },
        ],
      }),
    });
  });

  it("aponta cada campo errado", () => {
    expect(
      errors(ebook, {
        nome: "A",
        whatsapp: "123",
        cargo: "senador",
        cidade: " ",
        extra: 1,
      }),
    ).toEqual({
      nome: "Use pelo menos 2 caracteres.",
      whatsapp: "Telefone inválido. Inclua o DDD.",
      email: "Campo obrigatório.",
      cargo: "Opção inválida.",
      cidade: "Campo obrigatório.",
      consentimento: "É preciso aceitar para enviar.",
      extra: "Este campo não existe no formulário.",
    });
    expect(errors(ebook, [])).toEqual({ "": "Envie um objeto com os campos." });
  });

  it("não perde o lead por causa de uma UTM estranha", () => {
    const body = { ...valid, utm_source: "x".repeat(900), utm_term: 5 };
    const result = parseSubmission(ebook, body);
    expect(result.ok && result.lead.utmSource).toHaveLength(191);
  });
});

describe("tipos", () => {
  it.each<[Partial<EditorField>, unknown[], unknown[]]>([
    [
      { type: "number", min: "1", max: "10" },
      [1, "7", "2.5", ""],
      [0, 11, "x", true],
    ],
    [{ type: "date" }, ["2026-02-28", null], ["2026-02-30", "28/02/2026"]],
    [{ type: "url" }, ["https://a.com"], ["a.com", "javascript:alert(1)"]],
    [{ type: "checkbox" }, [true, "false", undefined], ["talvez", 3]],
    [{ type: "checkbox", required: true }, [true, "on"], [false, undefined]],
    [
      { type: "multiselect", options: "a\nb" },
      [["a", "b"], "a", []],
      [["z"], ["a", "a"], 1],
    ],
    [
      { type: "multiselect", options: "a", required: true },
      [["a"]],
      [[], undefined],
    ],
    [{ type: "text", max: "3" }, ["abc"], ["abcd", 5, ["a"]]],
  ])("%j", (field, good, bad) => {
    const fields = one(field);
    for (const value of good) expect(accepts(fields, value)).toBe(true);
    for (const value of bad) expect(accepts(fields, value)).toBe(false);
  });

  it("exige um contato mesmo se os campos forem opcionais", () => {
    expect(errors(build(contact), {})).toEqual({
      email: "Informe e-mail ou telefone.",
    });
  });
});

describe("editor", () => {
  it("aceita o ponto de partida e volta do banco igual", () => {
    expect(editorErrors(...defaultFields())).toBeUndefined();
    expect(build(...toEditorFields(ebook))).toEqual(ebook);
  });

  it("recusa configurações sem sentido", () => {
    const field = (change: Partial<EditorField>) =>
      editorErrors(contact, newField({ label: "X", key: "x", ...change }));
    expect(field({ key: "email" })).toEqual([
      "1.key: Já existe um campo com este nome.",
    ]);
    expect(field({ key: "utm_source" })).toEqual([
      "1.key: Este nome é reservado.",
    ]);
    expect(field({ key: "Meu Campo" })).toHaveLength(1);
    expect(field({ type: "select" })).toEqual([
      "1.options: Informe pelo menos uma opção.",
    ]);
    expect(field({ type: "select", options: "a\na" })).toEqual([
      "1.options: Há opções repetidas.",
    ]);
    expect(field({ min: "5", max: "2" })).toEqual([
      "1.max: Deve ser maior que o mínimo.",
    ]);
    expect(field({ column: "city", max: "999" })).toEqual([
      "1.max: O limite deste campo é 120.",
    ]);
    expect(editorErrors(newField({ label: "X", key: "x" }))).toEqual([
      ": Inclua um campo de e-mail ou telefone para contatar o lead.",
    ]);
  });

  it("gera nomes para a API", () => {
    expect(keyFromLabel("Cargo que pretende?")).toBe("cargo_que_pretende");
    expect(keyFromLabel("2º Órgão")).toBe("orgao");
  });
});

it("o exemplo da documentação passa na própria validação", () => {
  const all = build(
    contact,
    ...(
      [
        "text",
        "textarea",
        "phone",
        "number",
        "date",
        "url",
        "select",
        "multiselect",
        "checkbox",
        "consent",
      ] as const
    ).map((type) =>
      newField({
        label: type,
        key: type,
        type,
        required: true,
        options: "a\nb",
        ...(type === "text" && { min: "20", max: "22" }),
        ...(type === "number" && { min: "5" }),
      }),
    ),
  );
  expect(errors(all, exampleBody(all))).toEqual({});
  expect(errors(ebook, exampleBody(ebook))).toEqual({});
});
