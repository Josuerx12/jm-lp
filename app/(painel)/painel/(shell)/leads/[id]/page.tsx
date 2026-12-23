import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { LeadForm } from "@/components/painel/lead-form";
import { LeadStatusBadge, leadTitle } from "@/components/painel/lead-status";
import { PageHeader } from "@/components/painel/page-header";
import { requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { readAnswers } from "@/lib/forms/submission";
import { formatDateTime } from "@/lib/painel/format";

export const metadata: Metadata = { title: "Lead" };

function Details({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="grid gap-4 text-sm sm:grid-cols-[10rem_1fr]">
      {rows
        .filter(([, value]) => value !== null && value !== "")
        .map(([label, value], i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: lista fixa, e rótulos podem se repetir
          <div key={i} className="contents">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="-mt-3 break-words whitespace-pre-wrap sm:mt-0">
              {value}
            </dd>
          </div>
        ))}
    </dl>
  );
}

export default async function LeadPage({
  params,
}: PageProps<"/painel/leads/[id]">) {
  const user = await requireUser();
  const { id } = await params;
  const lead = await db().lead.findUnique({
    where: { id },
    include: {
      campaign: { select: { name: true } },
      form: { select: { name: true } },
    },
  });
  if (!lead) notFound();
  const answers = readAnswers(lead.answers);
  const title = leadTitle(lead);

  return (
    <>
      <PageHeader
        title={title}
        description={`${lead.campaign.name} · ${lead.form.name} · ${formatDateTime(lead.createdAt)}`}
        back={{ href: "/painel/leads", label: "Leads" }}
      >
        <LeadStatusBadge status={lead.status} />
      </PageHeader>
      <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="grid gap-6">
          <section className="rounded-xl border bg-card p-5">
            <h2 className="mb-4 font-semibold">Dados</h2>
            <Details
              rows={[
                [
                  "E-mail",
                  lead.email && (
                    <a
                      href={`mailto:${lead.email}`}
                      className="hover:text-primary"
                    >
                      {lead.email}
                    </a>
                  ),
                ],
                [
                  "Telefone",
                  lead.phone && (
                    <a
                      href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}
                      className="hover:text-primary"
                    >
                      {lead.phone}
                    </a>
                  ),
                ],
                ["Cidade", lead.city],
                ["Mensagem", lead.message],
                [
                  "Consentimento",
                  lead.consentAt
                    ? `Registrado em ${formatDateTime(lead.consentAt)}`
                    : "Não registrado",
                ],
              ]}
            />
          </section>
          {answers.length > 0 && (
            <section className="rounded-xl border bg-card p-5">
              <h2 className="mb-4 font-semibold">Respostas do formulário</h2>
              <Details rows={answers.map(({ label, text }) => [label, text])} />
            </section>
          )}
          <section className="rounded-xl border bg-card p-5">
            <h2 className="mb-4 font-semibold">Origem</h2>
            <Details
              rows={[
                ["Campanha", lead.campaign.name],
                ["Formulário", lead.form.name],
                ["Página", lead.pageUrl],
                ["utm_source", lead.utmSource],
                ["utm_medium", lead.utmMedium],
                ["utm_campaign", lead.utmCampaign],
                ["utm_content", lead.utmContent],
                ["utm_term", lead.utmTerm],
              ]}
            />
          </section>
        </div>
        {user.role === "ADMIN" ? (
          <LeadForm
            id={lead.id}
            name={title}
            status={lead.status}
            notes={lead.notes ?? ""}
          />
        ) : (
          lead.notes && (
            <section className="rounded-xl border bg-card p-5">
              <h2 className="mb-3 font-semibold">Anotações</h2>
              <p className="text-sm whitespace-pre-wrap">{lead.notes}</p>
            </section>
          )
        )}
      </div>
    </>
  );
}
