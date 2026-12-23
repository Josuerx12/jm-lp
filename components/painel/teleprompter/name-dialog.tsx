"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { ReactNode } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { TextField } from "@/components/painel/field";
import { Button } from "@/components/painel/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/painel/ui/dialog";
import { useAction } from "@/components/painel/use-action";
import type { ActionResult } from "@/lib/painel/action-result";
import { folderSchema } from "@/lib/schemas";

type Props = {
  trigger: ReactNode;
  title: string;
  initialName?: string;
  submitLabel: string;
  onSubmit: (data: { name: string }) => Promise<ActionResult<unknown>>;
};

/** Diálogo para criar ou renomear uma pasta de cliente. */
export function NameDialog({ trigger, title, ...form }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <NameForm {...form} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

function NameForm({
  initialName = "",
  submitLabel,
  onSubmit,
  onDone,
}: Omit<Props, "trigger" | "title"> & { onDone: () => void }) {
  const { pending, run } = useAction();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(folderSchema),
    defaultValues: { name: initialName },
  });
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={handleSubmit((data) =>
        run(() => onSubmit(data), { onSuccess: onDone }),
      )}
    >
      <TextField
        id="folder-name"
        label="Nome do cliente / pasta"
        autoComplete="off"
        error={formState.errors.name?.message}
        {...register("name")}
      />
      <DialogFooter>
        <Button type="submit" disabled={pending}>
          {submitLabel}
        </Button>
      </DialogFooter>
    </form>
  );
}
