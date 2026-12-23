"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { KeyRound, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { ConfirmButton } from "@/components/painel/confirm-button";
import { CopyButton } from "@/components/painel/copy-button";
import { Badge } from "@/components/painel/ui/badge";
import { Button } from "@/components/painel/ui/button";
import { Input } from "@/components/painel/ui/input";
import { useAction } from "@/components/painel/use-action";
import { createApiKey, revokeApiKey } from "@/lib/painel/actions/campaigns";
import { apiKeySchema } from "@/lib/schemas";

type Key = {
  id: string;
  name: string;
  prefix: string;
  createdAt: string;
  lastUsedAt: string | null;
  revokedAt: string | null;
};

export function ApiKeys({ formId, keys }: { formId: string; keys: Key[] }) {
  const { pending, run } = useAction();
  const [created, setCreated] = useState<string | null>(null);
  const { register, handleSubmit, reset, formState } = useForm({
    resolver: zodResolver(apiKeySchema),
    defaultValues: { name: "" },
  });
  const error = formState.errors.name?.message;

  return (
    <section className="rounded-xl border bg-card p-5">
      <h2 className="font-semibold">Chaves de API</h2>
      <p className="mt-1 mb-4 text-sm text-muted-foreground">
        Uma chave só envia leads deste formulário. Ela não lê nenhum dado.
      </p>
      <form
        noValidate
        className="flex flex-wrap gap-2"
        onSubmit={handleSubmit((data) =>
          run(() => createApiKey(formId, data), {
            onSuccess: ({ key }) => {
              setCreated(key);
              reset();
            },
          }),
        )}
      >
        <Input
          aria-label="Nome da nova chave"
          aria-invalid={error ? true : undefined}
          placeholder="Ex.: Landing page"
          autoComplete="off"
          className="min-w-48 flex-1"
          {...register("name")}
        />
        <Button type="submit" disabled={pending}>
          <KeyRound aria-hidden="true" />
          Gerar chave
        </Button>
      </form>
      {error && (
        <p role="alert" className="mt-2 text-xs text-warning">
          {error}
        </p>
      )}

      {created && (
        <div className="mt-4 grid gap-3 rounded-lg border border-primary/50 bg-primary/10 p-4">
          <p className="flex items-center gap-2 text-sm font-medium">
            <TriangleAlert
              className="size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            Copie agora: esta chave não será mostrada de novo.
          </p>
          <code className="rounded bg-black/50 p-3 text-sm break-all">
            {created}
          </code>
          <div className="flex gap-2">
            <CopyButton text={created} label="Copiar chave" />
            <Button size="sm" variant="ghost" onClick={() => setCreated(null)}>
              Já guardei
            </Button>
          </div>
        </div>
      )}

      {keys.length > 0 && (
        <ul className="mt-5 divide-y border-t">
          {keys.map((key) => (
            <li
              key={key.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 last:pb-0"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium break-words">
                  {key.name}{" "}
                  <code className="ml-1 text-xs font-normal text-muted-foreground">
                    {key.prefix}…
                  </code>
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Criada em {key.createdAt} ·{" "}
                  {key.lastUsedAt
                    ? `último uso em ${key.lastUsedAt}`
                    : "nunca usada"}
                </p>
              </div>
              {key.revokedAt ? (
                <Badge variant="outline">Revogada em {key.revokedAt}</Badge>
              ) : (
                <ConfirmButton
                  variant="outline"
                  size="sm"
                  disabled={pending}
                  title={`Revogar a chave "${key.name}"?`}
                  description="Os formulários que usam esta chave param de enviar leads na hora. Não dá para desfazer."
                  confirmLabel="Revogar"
                  onConfirm={() =>
                    run(() => revokeApiKey(key.id), {
                      success: "Chave revogada.",
                    })
                  }
                >
                  Revogar
                </ConfirmButton>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
