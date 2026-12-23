"use client";

import { unstable_rethrow } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

import type { ActionResult } from "@/lib/painel/action-result";

type Options<T> = {
  success?: string;
  onSuccess?: (data: T) => void;
};

/** Executa uma server action mostrando sucesso ou erro em um aviso. */
export function useAction() {
  const [pending, startTransition] = useTransition();

  const run = <T>(
    action: () => Promise<ActionResult<T>>,
    { success, onSuccess }: Options<T> = {},
  ) =>
    startTransition(async () => {
      try {
        const result = await action();
        if (!result.ok) {
          toast.error(result.error);
          return;
        }
        if (success) toast.success(success);
        onSuccess?.(result.data);
      } catch (error) {
        unstable_rethrow(error);
        toast.error("Não foi possível concluir. Verifique a conexão.");
      }
    });

  return { pending, run };
}
