import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { EmptyState, PageHeader } from "@/components/painel/page-header";
import { Badge } from "@/components/painel/ui/badge";
import { Button } from "@/components/painel/ui/button";
import { requireAdmin } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { plural } from "@/lib/painel/format";

export const metadata: Metadata = { title: "Campanhas e API" };

export default async function CampaignsPage() {
  await requireAdmin();
  const campaigns = await db().campaign.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { leads: true, forms: true } },
    },
  });

  return (
    <>
      <PageHeader
        title="Campanhas e API"
        description="Cada campanha tem seus formulários, com campos e chave de API próprios."
      >
        <Button asChild>
          <Link href="/painel/campanhas/nova">
            <Plus aria-hidden="true" />
            Nova campanha
          </Link>
        </Button>
      </PageHeader>
      {campaigns.length === 0 ? (
        <EmptyState>
          Crie a primeira campanha e defina os campos do formulário.
        </EmptyState>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map(({ id, name, archivedAt, _count }) => (
            <li
              key={id}
              className="relative rounded-tr-3xl rounded-bl-3xl border bg-card p-5 transition-colors focus-within:border-primary/60 hover:border-primary/60"
            >
              <div className="flex items-start justify-between gap-2">
                <Link
                  href={`/painel/campanhas/${id}`}
                  className="min-w-0 truncate font-semibold outline-none after:absolute after:inset-0"
                >
                  {name}
                </Link>
                {archivedAt && <Badge variant="outline">Arquivada</Badge>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {plural(_count.leads, "lead", "leads")} ·{" "}
                {plural(_count.forms, "formulário", "formulários")}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
