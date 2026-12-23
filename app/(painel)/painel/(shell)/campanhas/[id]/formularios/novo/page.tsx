import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FormEditor } from "@/components/painel/forms/form-editor";
import { PageHeader } from "@/components/painel/page-header";
import { requireAdmin } from "@/lib/auth/dal";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Novo formulário" };

export default async function NewFormPage({
  params,
}: PageProps<"/painel/campanhas/[id]/formularios/novo">) {
  await requireAdmin();
  const { id } = await params;
  const campaign = await db().campaign.findUnique({ where: { id } });
  if (!campaign) notFound();
  return (
    <>
      <PageHeader
        title="Novo formulário"
        back={{ href: `/painel/campanhas/${id}`, label: campaign.name }}
      />
      <div className="max-w-4xl">
        <FormEditor campaignId={id} />
      </div>
    </>
  );
}
