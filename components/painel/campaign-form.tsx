"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, useFormContext } from "react-hook-form";

import { ConfirmButton } from "@/components/painel/confirm-button";
import { Field, TextField } from "@/components/painel/field";
import { Button } from "@/components/painel/ui/button";
import { Textarea } from "@/components/painel/ui/textarea";
import { useAction } from "@/components/painel/use-action";
import {
  setCampaignArchived,
  updateCampaign,
} from "@/lib/painel/actions/campaigns";
import { campaignSchema } from "@/lib/schemas";

type Values = { name: string; origins: string };

/** Nome e sites autorizados, iguais na criação e na edição. */
export function CampaignInputs() {
  const { register, formState } = useFormContext<Values>();
  const { errors } = formState;
  return (
    <>
      <TextField
        id="campaign-name"
        label="Nome da campanha"
        autoComplete="off"
        error={errors.name?.message}
        {...register("name")}
      />
      <Field
        id="campaign-origins"
        label="Sites autorizados (opcional)"
        error={errors.origins?.message}
        hint="Um por linha, como https://campanha.com.br. Só é necessário se o formulário enviar direto do navegador."
      >
        <Textarea
          id="campaign-origins"
          className="min-h-20 font-mono text-sm"
          spellCheck={false}
          {...register("origins")}
        />
      </Field>
    </>
  );
}

export function CampaignForm({
  campaign,
}: {
  campaign: Values & { id: string };
}) {
  const { pending, run } = useAction();
  const { id, name, origins } = campaign;
  const form = useForm({
    resolver: zodResolver(campaignSchema),
    defaultValues: { name, origins },
  });

  return (
    <FormProvider {...form}>
      <form
        noValidate
        className="grid gap-4"
        onSubmit={form.handleSubmit((data) =>
          run(() => updateCampaign(id, data), { success: "Campanha salva." }),
        )}
      >
        <CampaignInputs />
        <Button type="submit" disabled={pending} className="justify-self-end">
          Salvar
        </Button>
      </form>
    </FormProvider>
  );
}

export function ArchiveCampaignButton({
  id,
  archived,
}: {
  id: string;
  archived: boolean;
}) {
  const { pending, run } = useAction();
  if (archived) {
    return (
      <Button
        variant="outline"
        disabled={pending}
        onClick={() =>
          run(() => setCampaignArchived(id, false), {
            success: "Campanha reativada.",
          })
        }
      >
        Reativar
      </Button>
    );
  }
  return (
    <ConfirmButton
      variant="outline"
      disabled={pending}
      title="Arquivar campanha?"
      description="A API passa a recusar novos leads. Os leads atuais continuam no painel e você pode reativar depois."
      confirmLabel="Arquivar"
      onConfirm={() =>
        run(() => setCampaignArchived(id, true), {
          success: "Campanha arquivada.",
        })
      }
    >
      Arquivar
    </ConfirmButton>
  );
}
