"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormProvider, useForm, useFormContext } from "react-hook-form";

import { CampaignInputs } from "@/components/painel/campaign-form";
import { ConfirmButton } from "@/components/painel/confirm-button";
import { TextField } from "@/components/painel/field";
import { FieldsEditor } from "@/components/painel/forms/fields-editor";
import { Button } from "@/components/painel/ui/button";
import { useAction } from "@/components/painel/use-action";
import { defaultFields, type EditorField } from "@/lib/forms/fields";
import {
  createCampaign,
  createForm,
  deleteForm,
  updateForm,
} from "@/lib/painel/actions/campaigns";
import {
  type FormInput,
  formSchema,
  type NewCampaignInput,
  newCampaignSchema,
} from "@/lib/schemas";

function FormInputs() {
  const { register, formState } = useFormContext<FormInput>();
  return (
    <>
      <TextField
        id="form-name"
        label="Nome do formulário"
        placeholder="Ex.: Baixar eBook"
        autoComplete="off"
        error={formState.errors.formName?.message}
        {...register("formName")}
      />
      <FieldsEditor />
    </>
  );
}

const card = "grid gap-4 rounded-xl border bg-card p-5";
const formUrl = (campaignId: string, formId: string) =>
  `/painel/campanhas/${campaignId}/formularios/${formId}`;

/** Campanha nova, já com o primeiro formulário. */
export function NewCampaignForm() {
  const router = useRouter();
  const { pending, run } = useAction();
  const form = useForm({
    resolver: zodResolver(newCampaignSchema, undefined, { raw: true }),
    defaultValues: {
      name: "",
      origins: "",
      formName: "",
      fields: defaultFields(),
    } satisfies NewCampaignInput as NewCampaignInput,
  });
  return (
    <FormProvider {...form}>
      <form
        noValidate
        className="grid max-w-4xl gap-6"
        onSubmit={form.handleSubmit((data) =>
          run(() => createCampaign(data), {
            success: "Campanha criada. Agora gere a chave de API.",
            onSuccess: ({ id, formId }) => router.push(formUrl(id, formId)),
          }),
        )}
      >
        <section className={card}>
          <h2 className="font-semibold">Campanha</h2>
          <CampaignInputs />
        </section>
        <section className={card}>
          <h2 className="font-semibold">Primeiro formulário</h2>
          <FormInputs />
        </section>
        <Button type="submit" disabled={pending} className="justify-self-end">
          Criar campanha
        </Button>
      </form>
    </FormProvider>
  );
}

type Props = {
  campaignId: string;
  form?: { id: string; name: string; fields: EditorField[] };
};

/** Formulário de uma campanha existente: cria ou edita. */
export function FormEditor({ campaignId, form: current }: Props) {
  const router = useRouter();
  const { pending, run } = useAction();
  const form = useForm({
    resolver: zodResolver(formSchema, undefined, { raw: true }),
    defaultValues: {
      formName: current?.name ?? "",
      fields: current?.fields ?? defaultFields(),
    } as FormInput,
  });

  const submit = form.handleSubmit((data) => {
    if (current) {
      run(() => updateForm(current.id, data), {
        success: "Formulário salvo. As regras já valem na API.",
        onSuccess: () => form.reset(data),
      });
    } else {
      run(() => createForm(campaignId, data), {
        success: "Formulário criado. Agora gere a chave de API.",
        onSuccess: ({ id }) => router.push(formUrl(campaignId, id)),
      });
    }
  });

  return (
    <FormProvider {...form}>
      <form noValidate className={card} onSubmit={submit}>
        <div>
          <h2 className="font-semibold">Campos e validações</h2>
          {current && (
            <p className="mt-1 text-sm text-muted-foreground">
              As mudanças valem na hora. Atualize a página da campanha junto,
              senão os envios dela podem ser recusados.
            </p>
          )}
        </div>
        <FormInputs />
        <div className="flex flex-wrap justify-end gap-2">
          {current && (
            <ConfirmButton
              variant="outline"
              className="mr-auto"
              disabled={pending}
              title={`Excluir o formulário "${current.name}"?`}
              description="As chaves dele param de funcionar. Só é possível se ele ainda não recebeu leads."
              confirmLabel="Excluir formulário"
              onConfirm={() =>
                run(() => deleteForm(current.id), {
                  success: "Formulário excluído.",
                  onSuccess: () =>
                    router.push(`/painel/campanhas/${campaignId}`),
                })
              }
            >
              Excluir formulário
            </ConfirmButton>
          )}
          <Button type="submit" disabled={pending}>
            {current ? "Salvar formulário" : "Criar formulário"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
