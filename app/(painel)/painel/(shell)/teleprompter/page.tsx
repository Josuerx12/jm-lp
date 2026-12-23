import { Download, FileUp } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/painel/page-header";
import { BackupDialog } from "@/components/painel/teleprompter/backup-dialog";
import { FolderGrid } from "@/components/painel/teleprompter/folder-grid";
import { Button } from "@/components/painel/ui/button";
import { requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Teleprompter" };

export default async function TeleprompterPage() {
  await requireUser();
  const folders = await db().scriptFolder.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, _count: { select: { scripts: true } } },
  });

  return (
    <>
      <PageHeader
        title="Teleprompter"
        description="Uma pasta por cliente, compartilhada com a equipe."
      >
        <Button asChild>
          <Link href="/painel/teleprompter/importar">
            <FileUp aria-hidden="true" />
            Importar roteiros
          </Link>
        </Button>
        <BackupDialog />
        <Button asChild variant="outline">
          <a href="/painel/teleprompter/backup" download>
            <Download aria-hidden="true" />
            Baixar backup
          </a>
        </Button>
      </PageHeader>
      <FolderGrid
        folders={folders.map(({ id, name, _count }) => ({
          id,
          name,
          scripts: _count.scripts,
        }))}
      />
    </>
  );
}
