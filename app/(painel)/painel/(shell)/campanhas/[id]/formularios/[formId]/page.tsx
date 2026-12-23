import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ApiExample } from "@/components/painel/api-example";
import { ApiKeys } from "@/components/painel/api-keys";
import { FormEditor } from "@/components/painel/forms/form-editor";
import { PageHeader } from "@/components/painel/page-header";
import { Button } from "@/components/painel/ui/button";
import { requireAdmin } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { readFields, toEditorFields } from "@/lib/forms/fields";
import { apiEndpoint, formatDate, formatDateTime } from "@/lib/painel/format";

export const metadata: Metadata = { title: "Formulário" };

export default async function FormPage({
  params,
}: PageProps<"/painel/campanhas/[id]/formularios/[formId]">) {
  await requireAdmin();
  const { id, formId } = await params;
  const form = await db().form.findFirst({
    where: { id: formId, campaignId: id },
    include: {
      campaign: { select: { name: true, archivedAt: true } },
      apiKeys: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!form) notFound();
  const fields = readFields(form.fields);

  return (
    <>
      <PageHeader
        title={form.name}
        description={
          form.campaign.archivedAt
            ? "Campanha arquivada: a API recusa novos leads."
            : undefined
        }
        back={{ href: `/painel/campanhas/${id}`, label: form.campaign.name }}
      >
        <Button asChild variant="outline">
          <Link href={`/painel/leads?formulario=${form.id}`}>Ver leads</Link>
        </Button>
      </PageHeader>
      <div className="grid max-w-4xl gap-6">
        <ApiKeys
          formId={form.id}
          keys={form.apiKeys.map((key) => ({
            id: key.id,
            name: key.name,
            prefix: key.prefix,
            createdAt: formatDate(key.createdAt),
            lastUsedAt: key.lastUsedAt && formatDateTime(key.lastUsedAt),
            revokedAt: key.revokedAt && formatDate(key.revokedAt),
          }))}
        />
        <FormEditor
          campaignId={id}
          form={{
            id: form.id,
            name: form.name,
            fields: toEditorFields(fields),
          }}
        />
        <ApiExample endpoint={apiEndpoint()} fields={fields} />
      </div>
    </>
  );
}
