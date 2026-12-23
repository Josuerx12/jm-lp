import { Pencil, Play, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EmptyState, PageHeader } from "@/components/painel/page-header";
import { Button } from "@/components/painel/ui/button";
import { requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/painel/format";

export const metadata: Metadata = { title: "Roteiros" };

export default async function FolderPage({
  params,
}: PageProps<"/painel/teleprompter/[folderId]">) {
  await requireUser();
  const { folderId } = await params;
  const folder = await db().scriptFolder.findUnique({
    where: { id: folderId },
    include: {
      scripts: {
        orderBy: { createdAt: "asc" },
        select: { id: true, title: true, updatedAt: true },
      },
    },
  });
  if (!folder) notFound();
  const base = `/painel/teleprompter/${folder.id}`;

  return (
    <>
      <PageHeader
        title={folder.name}
        back={{ href: "/painel/teleprompter", label: "Clientes" }}
      >
        <Button asChild>
          <Link href={`${base}/novo`}>
            <Plus aria-hidden="true" />
            Novo roteiro
          </Link>
        </Button>
      </PageHeader>
      {folder.scripts.length === 0 ? (
        <EmptyState>
          Esta pasta ainda não tem roteiros. Clique em “Novo roteiro”.
        </EmptyState>
      ) : (
        <ul className="grid gap-3">
          {folder.scripts.map((script) => (
            <li
              key={script.id}
              className="relative flex items-center gap-4 rounded-xl border bg-card p-4 transition-colors focus-within:border-primary/60 hover:border-primary/60"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-tr-xl rounded-bl-xl bg-primary text-primary-foreground">
                <Play className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <Link
                  href={`${base}/${script.id}`}
                  className="block truncate font-semibold outline-none after:absolute after:inset-0"
                >
                  {script.title}
                </Link>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Atualizado em {formatDate(script.updatedAt)}
                </p>
              </div>
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="relative z-10"
              >
                <Link
                  href={`${base}/${script.id}/editar`}
                  aria-label={`Editar ${script.title}`}
                >
                  <Pencil aria-hidden="true" />
                  Editar
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
