import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/painel/page-header";
import { ScriptForm } from "@/components/painel/teleprompter/script-form";
import { requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Editar roteiro" };

export default async function EditScriptPage({
  params,
}: PageProps<"/painel/teleprompter/[folderId]/[scriptId]/editar">) {
  await requireUser();
  const { folderId, scriptId } = await params;
  const script = await db().script.findFirst({
    where: { id: scriptId, folderId },
    include: { folder: true },
  });
  if (!script) notFound();
  const { id, title, text, version, folder } = script;

  return (
    <>
      <PageHeader
        title="Editar roteiro"
        back={{
          href: `/painel/teleprompter/${folder.id}`,
          label: folder.name,
        }}
      />
      <ScriptForm folderId={folder.id} script={{ id, title, text, version }} />
    </>
  );
}
