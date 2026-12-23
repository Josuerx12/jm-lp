import type { Metadata } from "next";

import { PageHeader } from "@/components/painel/page-header";
import { ImportWizard } from "@/components/painel/teleprompter/import-wizard";
import { requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Importar roteiros" };

export default async function ImportPage() {
  await requireUser();
  const folders = await db().scriptFolder.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });
  return (
    <>
      <PageHeader
        title="Importar roteiros"
        description="Um arquivo PDF, DOCX, DOC ou TXT com um ou vários roteiros."
        back={{ href: "/painel/teleprompter", label: "Clientes" }}
      />
      <ImportWizard folders={folders} />
    </>
  );
}
