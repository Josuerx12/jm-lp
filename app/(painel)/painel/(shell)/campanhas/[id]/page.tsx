import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArchiveCampaignButton,
  CampaignForm,
} from "@/components/painel/campaign-form";
import { EmptyState, PageHeader } from "@/components/painel/page-header";
import { Button } from "@/components/painel/ui/button";
import { requireAdmin } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { readFields } from "@/lib/forms/fields";
import { plural } from "@/lib/painel/format";

export const metadata: Metadata = { title: "Campanha" };

export default async function CampaignPage({
  params,
}: PageProps<"/painel/campanhas/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const campaign = await db().campaign.findUnique({
    where: { id },
    include: {
      forms: {
        orderBy: { createdAt: "asc" },
        include: {
          _count: {
            select: { leads: true, apiKeys: { where: { revokedAt: null } } },
          },
        },
      },
    },
  });
  if (!campaign) notFound();
  const base = `/painel/campanhas/${campaign.id}/formularios`;
  const origins = Array.isArray(campaign.allowedOrigins)
    ? campaign.allowedOrigins.join("\n")
    : "";

  return (
    <>
      <PageHeader
        title={campaign.name}
        description={
          campaign.archivedAt
            ? "Arquivada: a API recusa novos leads desta campanha."
            : undefined
        }
        back={{ href: "/painel/campanhas", label: "Campanhas" }}
      >
        <Button asChild variant="outline">
          <Link href={`/painel/leads?campanha=${campaign.id}`}>Ver leads</Link>
        </Button>
        <ArchiveCampaignButton
          id={campaign.id}
          archived={Boolean(campaign.archivedAt)}
        />
      </PageHeader>
      <div className="grid gap-6">
        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="font-title text-lg">Formulários</h2>
            <Button asChild size="sm">
              <Link href={`${base}/novo`}>
                <Plus aria-hidden="true" />
                Novo formulário
              </Link>
            </Button>
          </div>
          {campaign.forms.length === 0 ? (
            <EmptyState>
              Crie um formulário para gerar uma chave de API.
            </EmptyState>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {campaign.forms.map((form) => (
                <li
                  key={form.id}
                  className="relative rounded-tr-3xl rounded-bl-3xl border bg-card p-5 transition-colors focus-within:border-primary/60 hover:border-primary/60"
                >
                  <Link
                    href={`${base}/${form.id}`}
                    className="block truncate font-semibold outline-none after:absolute after:inset-0"
                  >
                    {form.name}
                  </Link>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {plural(readFields(form.fields).length, "campo", "campos")}{" "}
                    · {plural(form._count.leads, "lead", "leads")} ·{" "}
                    {plural(form._count.apiKeys, "chave", "chaves")}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="rounded-xl border bg-card p-5">
          <h2 className="mb-4 font-semibold">Dados da campanha</h2>
          <CampaignForm
            campaign={{ id: campaign.id, name: campaign.name, origins }}
          />
        </section>
      </div>
    </>
  );
}
