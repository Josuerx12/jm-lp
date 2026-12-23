"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { ConfirmButton } from "@/components/painel/confirm-button";
import { Field } from "@/components/painel/field";
import {
  type LeadStatusKey,
  leadStatuses,
} from "@/components/painel/lead-status";
import { NativeSelect } from "@/components/painel/native-select";
import { Button } from "@/components/painel/ui/button";
import { Textarea } from "@/components/painel/ui/textarea";
import { useAction } from "@/components/painel/use-action";
import { deleteLead, updateLead } from "@/lib/painel/actions/leads";
import { leadUpdateSchema } from "@/lib/schemas";

type Props = {
  id: string;
  name: string;
  status: LeadStatusKey;
  notes: string;
};

export function LeadForm({ id, name, status, notes }: Props) {
  const router = useRouter();
  const { pending, run } = useAction();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(leadUpdateSchema),
    defaultValues: { status, notes },
  });

  return (
    <form
      noValidate
      className="grid gap-4 rounded-xl border bg-card p-5"
      onSubmit={handleSubmit((data) =>
        run(() => updateLead(id, data), { success: "Lead atualizado." }),
      )}
    >
      <h2 className="font-semibold">Atendimento</h2>
      <Field id="lead-status" label="Status">
        <NativeSelect id="lead-status" {...register("status")}>
          {Object.entries(leadStatuses).map(([value, { label }]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <Field
        id="lead-notes"
        label="Anotações"
        error={formState.errors.notes?.message}
      >
        <Textarea id="lead-notes" className="min-h-32" {...register("notes")} />
      </Field>
      <div className="flex flex-wrap justify-between gap-2">
        <ConfirmButton
          variant="outline"
          disabled={pending}
          title={`Excluir ${name}?`}
          description="Todos os dados deste lead serão apagados em definitivo."
          confirmLabel="Excluir lead"
          onConfirm={() =>
            run(() => deleteLead(id), {
              success: "Lead excluído.",
              onSuccess: () => router.push("/painel/leads"),
            })
          }
        >
          Excluir
        </ConfirmButton>
        <Button type="submit" disabled={pending}>
          Salvar
        </Button>
      </div>
    </form>
  );
}
