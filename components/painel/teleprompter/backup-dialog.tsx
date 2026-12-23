"use client";

import { Upload } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Field } from "@/components/painel/field";
import { Button } from "@/components/painel/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/painel/ui/dialog";
import { Input } from "@/components/painel/ui/input";
import { Textarea } from "@/components/painel/ui/textarea";
import { useAction } from "@/components/painel/use-action";
import { importBackup } from "@/lib/painel/actions/teleprompter";
import { plural } from "@/lib/painel/format";

/** Um pouco abaixo do limite de 4 MB das server actions. */
const MAX_BYTES = 3_800_000;

export function BackupDialog() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const { pending, run } = useAction();

  const submit = () => {
    if (new Blob([text]).size > MAX_BYTES) {
      toast.error("Backup grande demais (máximo de 3,8 MB).");
      return;
    }
    run(() => importBackup(text), {
      onSuccess: ({ folders, scripts }) => {
        toast.success(
          `Importado: ${plural(folders, "pasta", "pastas")} e ${plural(scripts, "roteiro", "roteiros")}.`,
        );
        setText("");
        setOpen(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Upload aria-hidden="true" />
          Importar backup
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Importar backup</DialogTitle>
          <DialogDescription>
            No teleprompter antigo, clique em “Copiar backup” e cole aqui. As
            pastas são adicionadas; nada do que já existe é apagado.
          </DialogDescription>
        </DialogHeader>
        <Field id="backup-file" label="Arquivo .json">
          <Input
            id="backup-file"
            type="file"
            accept=".json,application/json"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              if (file) setText(await file.text());
            }}
          />
        </Field>
        <Field id="backup-text" label="Ou cole o texto copiado">
          <Textarea
            id="backup-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="h-40 resize-none font-mono text-xs"
            spellCheck={false}
          />
        </Field>
        <DialogFooter>
          <Button onClick={submit} disabled={pending || !text.trim()}>
            Importar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
