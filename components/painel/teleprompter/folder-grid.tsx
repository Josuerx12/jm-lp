"use client";

import { FolderPlus, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";

import { ConfirmButton } from "@/components/painel/confirm-button";
import { NameDialog } from "@/components/painel/teleprompter/name-dialog";
import { Button } from "@/components/painel/ui/button";
import { useAction } from "@/components/painel/use-action";
import {
  createFolder,
  deleteFolder,
  renameFolder,
} from "@/lib/painel/actions/teleprompter";
import { plural } from "@/lib/painel/format";

type Folder = { id: string; name: string; scripts: number };

export function FolderGrid({ folders }: { folders: Folder[] }) {
  const { pending, run } = useAction();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {folders.map(({ id, name, scripts }) => {
        const count = plural(scripts, "roteiro", "roteiros");
        return (
          <li
            key={id}
            className="relative flex min-h-32 flex-col rounded-tr-3xl rounded-bl-3xl border bg-card p-5 transition-colors focus-within:border-primary/60 hover:border-primary/60"
          >
            {/* O link cobre o card; os botões ficam acima dele. */}
            <Link
              href={`/painel/teleprompter/${id}`}
              className="truncate font-semibold outline-none after:absolute after:inset-0"
            >
              {name}
            </Link>
            <span className="mt-1 text-sm text-muted-foreground">{count}</span>
            <div className="relative z-10 mt-auto flex gap-1 self-end">
              <NameDialog
                title="Renomear pasta"
                initialName={name}
                submitLabel="Salvar"
                onSubmit={(data) => renameFolder(id, data)}
                trigger={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Renomear ${name}`}
                  >
                    <Pencil aria-hidden="true" />
                  </Button>
                }
              />
              <ConfirmButton
                variant="ghost"
                size="icon"
                disabled={pending}
                aria-label={`Excluir ${name}`}
                title={`Excluir a pasta "${name}"?`}
                description={`${count} serão excluídos para toda a equipe. Esta ação não pode ser desfeita.`}
                confirmLabel="Excluir pasta"
                onConfirm={() =>
                  run(() => deleteFolder(id), { success: "Pasta excluída." })
                }
              >
                <Trash2 aria-hidden="true" />
              </ConfirmButton>
            </div>
          </li>
        );
      })}
      <li>
        <NameDialog
          title="Nova pasta de cliente"
          submitLabel="Criar pasta"
          onSubmit={createFolder}
          trigger={
            <button
              type="button"
              className="flex min-h-32 w-full items-center justify-center gap-2 rounded-tr-3xl rounded-bl-3xl border border-dashed text-sm text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <FolderPlus className="size-4" aria-hidden="true" />
              Nova pasta de cliente
            </button>
          }
        />
      </li>
    </ul>
  );
}
