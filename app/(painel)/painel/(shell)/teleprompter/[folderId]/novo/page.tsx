import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/painel/page-header";
import { ScriptForm } from "@/components/painel/teleprompter/script-form";
import { requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Novo roteiro" };

export default async function NewScriptPage({
  params,
}: PageProps<"/painel/teleprompter/[folderId]/novo">) {
  await requireUser();
  const { folderId } = await params;
  const folder = await db().scriptFolder.findUnique({
    where: { id: folderId },
  });
  if (!folder) notFound();

  return (
    <>
      <PageHeader
        title="Novo roteiro"
        back={{
          href: `/painel/teleprompter/${folder.id}`,
          label: folder.name,
        }}
      />
      <ScriptForm folderId={folder.id} />
    </>
  );
}
