import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Reader } from "@/components/painel/teleprompter/reader";
import { requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Leitura" };

/** Fora do grupo (shell): a leitura ocupa a tela toda, sem menu. */
export default async function ReadScriptPage({
  params,
}: PageProps<"/painel/teleprompter/[folderId]/[scriptId]">) {
  await requireUser();
  const { folderId, scriptId } = await params;
  const script = await db().script.findFirst({
    where: { id: scriptId, folderId },
    select: { title: true, text: true },
  });
  if (!script) notFound();
  const folderHref = `/painel/teleprompter/${folderId}`;
  return (
    <Reader
      title={script.title}
      text={script.text}
      backHref={folderHref}
      editHref={`${folderHref}/${scriptId}/editar`}
    />
  );
}
