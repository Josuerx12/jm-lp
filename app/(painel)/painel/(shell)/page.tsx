import type { Metadata } from "next";
import Link from "next/link";

import { LeadStatusBadge, leadTitle } from "@/components/painel/lead-status";
import { LeadsChart } from "@/components/painel/leads-chart";
import { EmptyState, PageHeader } from "@/components/painel/page-header";
import { requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import {
  formatDateTime,
  formatNumber,
  startOfDay,
  toIsoDay,
} from "@/lib/painel/format";

export const metadata: Metadata = { title: "Visão geral" };

const DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

export default async function OverviewPage() {
  const user = await requireUser();
  const today = startOfDay(toIsoDay(new Date()));
  const since = new Date(+today - (DAYS - 1) * DAY_MS);

  const [total, lastDays, waiting, perDay, perCampaign, campaigns, latest] =
    await Promise.all([
      db().lead.count(),
      db().lead.count({ where: { createdAt: { gte: since } } }),
      db().lead.count({ where: { status: "NEW" } }),
      db().$queryRaw<{ day: string; count: bigint }[]>`
        SELECT DATE_FORMAT(DATE_SUB(createdAt, INTERVAL 3 HOUR), '%Y-%m-%d') AS day,
               COUNT(*) AS count
        FROM \`Lead\` WHERE createdAt >= ${since} GROUP BY day`,
      db().lead.groupBy({
        by: ["campaignId"],
        where: { createdAt: { gte: since } },
        _count: { id: true },
        orderBy: { _count: { id: "desc" } },
        take: 6,
      }),
      db().campaign.findMany({ select: { id: true, name: true } }),
      db().lead.findMany({
        orderBy: { createdAt: "desc" },
        take: 6,
        include: {
          campaign: { select: { name: true } },
          form: { select: { name: true } },
        },
      }),
    ]);

  const counts = new Map(perDay.map((row) => [row.day, Number(row.count)]));
  const days = Array.from({ length: DAYS }, (_, i) => {
    const day = toIsoDay(new Date(+since + i * DAY_MS));
    return { day, count: counts.get(day) ?? 0 };
  });
  const names = new Map(campaigns.map(({ id, name }) => [id, name]));
  const topCount = perCampaign[0]?._count.id ?? 1;

  const totals = [
    { label: "Total de leads", value: total },
    { label: `Últimos ${DAYS} dias`, value: lastDays },
    { label: "Aguardando contato", value: waiting },
  ];

  return (
    <>
      <PageHeader title={`Olá, ${user.name.split(" ")[0]}`} />
      <dl className="grid gap-4 sm:grid-cols-3">
        {totals.map(({ label, value }) => (
          <div
            key={label}
            className="rounded-tr-3xl rounded-bl-3xl border bg-card p-5"
          >
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-2 text-4xl font-semibold">
              {formatNumber(value)}
            </dd>
          </div>
        ))}
      </dl>

      {total === 0 ? (
        <div className="mt-6">
          <EmptyState>
            Ainda não há leads. Eles aparecem aqui quando uma campanha usar a
            API.
          </EmptyState>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          <LeadsChart days={days} />
          <section className="rounded-xl border bg-card p-5">
            <h2 className="font-semibold">Por campanha</h2>
            <p className="text-sm text-muted-foreground">Últimos {DAYS} dias</p>
            <ul className="mt-4 grid gap-4">
              {perCampaign.map(({ campaignId, _count }) => (
                <li key={campaignId} className="text-sm">
                  <div className="flex justify-between gap-3">
                    <Link
                      href={`/painel/leads?campanha=${campaignId}`}
                      className="truncate hover:text-primary"
                    >
                      {names.get(campaignId)}
                    </Link>
                    <span className="tabular-nums">
                      {formatNumber(_count.id)}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-1.5 h-2 rounded-r bg-primary"
                    style={{ width: `${(_count.id / topCount) * 100}%` }}
                  />
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-xl border bg-card p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Últimos leads</h2>
              <Link
                href="/painel/leads"
                className="text-sm text-primary underline-offset-4 hover:underline"
              >
                Ver todos
              </Link>
            </div>
            <ul className="mt-3 divide-y">
              {latest.map((lead) => (
                <li
                  key={lead.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 last:pb-0"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/painel/leads/${lead.id}`}
                      className="font-medium hover:text-primary"
                    >
                      {leadTitle(lead)}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {lead.campaign.name} · {lead.form.name} ·{" "}
                      {formatDateTime(lead.createdAt)}
                    </p>
                  </div>
                  <LeadStatusBadge status={lead.status} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </>
  );
}
