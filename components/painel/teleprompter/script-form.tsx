"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { ConfirmButton } from "@/components/painel/confirm-button";
import { Field, TextField } from "@/components/painel/field";
import { Button } from "@/components/painel/ui/button";
import { Textarea } from "@/components/painel/ui/textarea";
import { useAction } from "@/components/painel/use-action";
import {
  createScript,
  deleteScript,
  updateScript,
} from "@/lib/painel/actions/teleprompter";
import { scriptSchema } from "@/lib/schemas";

type Props = {
  folderId: string;
  script?: { id: string; title: string; text: string; version: number };
};

export function ScriptForm({ folderId, script }: Props) {
  const router = useRouter();
  const { pending, run } = useAction();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(scriptSchema),
    defaultValues: { title: script?.title ?? "", text: script?.text ?? "" },
  });
  const { errors } = formState;
  const backToFolder = () => router.push(`/painel/teleprompter/${folderId}`);

  return (
    <form
      noValidate
      className="grid max-w-4xl gap-5"
      onSubmit={handleSubmit((data) =>
        run(
          () =>
            script
              ? updateScript(script.id, script.version, data)
              : createScript(folderId, data),
          { success: "Roteiro salvo.", onSuccess: backToFolder },
        ),
      )}
    >
      <TextField
        id="title"
        label="Título do roteiro"
        placeholder="Ex.: Vídeo de apresentação"
        autoComplete="off"
        error={errors.title?.message}
        {...register("title")}
      />
      <Field
        id="text"
        label="Texto do roteiro"
        error={errors.text?.message}
        hint="Para melhor acompanhamento por voz, escreva como você fala. Evite abreviações e números; prefira “dois mil e vinte e seis” a “2026”."
      >
        <Textarea
          id="text"
          placeholder="Cole ou escreva o roteiro. Use uma linha em branco para separar parágrafos."
          className="min-h-[50vh] text-base leading-relaxed"
          {...register("text")}
        />
      </Field>
      <div className="flex flex-wrap justify-end gap-2">
        {script && (
          <ConfirmButton
            variant="outline"
            disabled={pending}
            className="mr-auto"
            title={`Excluir o roteiro "${script.title}"?`}
            description="Ele será excluído para toda a equipe. Esta ação não pode ser desfeita."
            confirmLabel="Excluir roteiro"
            onConfirm={() =>
              run(() => deleteScript(script.id), {
                success: "Roteiro excluído.",
                onSuccess: backToFolder,
              })
            }
          >
            Excluir roteiro
          </ConfirmButton>
        )}
        <Button type="button" variant="ghost" onClick={backToFolder}>
          Cancelar
        </Button>
        <Button type="submit" disabled={pending}>
          {pending ? "Salvando…" : "Salvar roteiro"}
        </Button>
      </div>
    </form>
  );
}
