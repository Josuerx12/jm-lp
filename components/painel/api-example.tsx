import { CopyButton } from "@/components/painel/copy-button";
import { type FormField, fieldTypes } from "@/lib/forms/fields";
import { exampleBody } from "@/lib/forms/submission";

const examples = (endpoint: string, body: object) => [
  {
    title: "JavaScript (servidor da campanha)",
    code: `const response = await fetch("${endpoint}", {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${process.env.JM_API_KEY}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify(${JSON.stringify(body, null, 2).replaceAll("\n", "\n  ")}),
});
if (!response.ok) {
  // error.fields traz [{ path, message }] para mostrar em cada campo
  const { error } = await response.json();
}`,
  },
  {
    title: "cURL",
    code: `curl -X POST "${endpoint}" \\
  -H "Authorization: Bearer $JM_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(body).replaceAll("'", "'\\''")}'`,
  },
];

function rule({ type, options, min, max }: FormField) {
  const unit = type === "number" ? "" : " letras";
  return [
    fieldTypes[type].label,
    type === "date" && "AAAA-MM-DD",
    options?.map(({ value }) => value).join(", "),
    min !== undefined && `mín. ${min}${unit}`,
    max !== undefined && `máx. ${max}${unit}`,
  ]
    .filter(Boolean)
    .join(" · ");
}

type Props = { endpoint: string; fields: FormField[] };

/** Documentação gerada a partir dos campos salvos do formulário. */
export function ApiExample({ endpoint, fields }: Props) {
  return (
    <section className="min-w-0 rounded-xl border bg-card p-5">
      <h2 className="font-semibold">Como enviar um lead</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Prefira enviar pelo servidor. No navegador a chave fica visível, e o
        site precisa estar na lista de autorizados da campanha.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-muted-foreground">
            <tr>
              <th className="py-2 pr-4 font-medium">Nome na API</th>
              <th className="py-2 pr-4 font-medium">Regra</th>
              <th className="py-2 font-medium">Obrigatório</th>
            </tr>
          </thead>
          <tbody>
            {fields.map((field) => (
              <tr key={field.key} className="border-t align-top">
                <td className="py-2 pr-4 font-mono">{field.key}</td>
                <td className="py-2 pr-4 break-words">{rule(field)}</td>
                <td className="py-2">{field.required ? "Sim" : "Não"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Também são aceitos, sem criar campo: <code>page_url</code>,{" "}
        <code>utm_source</code>, <code>utm_medium</code>,{" "}
        <code>utm_campaign</code>, <code>utm_content</code> e{" "}
        <code>utm_term</code>. Qualquer outro nome é recusado.
      </p>
      {examples(endpoint, exampleBody(fields)).map(({ title, code }) => (
        <div key={title} className="mt-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="text-sm font-medium">{title}</h3>
            <CopyButton text={code} label="Copiar" />
          </div>
          <pre className="overflow-x-auto rounded-lg bg-black/60 p-4 text-xs leading-relaxed">
            <code>{code}</code>
          </pre>
        </div>
      ))}
    </section>
  );
}
