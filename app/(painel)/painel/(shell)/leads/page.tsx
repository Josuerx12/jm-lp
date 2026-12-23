import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { TextField } from "@/components/painel/field";
import {
  LeadStatusBadge,
  leadStatuses,
  leadTitle,
} from "@/components/painel/lead-status";
import { NativeSelect } from "@/components/painel/native-select";
import { EmptyState, PageHeader } from "@/components/painel/page-header";
import { Button } from "@/components/painel/ui/button";
import { Label } from "@/components/painel/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/painel/ui/table";
import { requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { formatDateTime, plural } from "@/lib/painel/format";
import {
  leadQuery,
  leadWhere,
  readLeadFilters,
} from "@/lib/painel/lead-filters";

export const metadata: Metadata = { title: "Leads" };

const PAGE_SIZE = 25;

export default async function LeadsPage({
  searchParams,
}: PageProps<"/painel/leads">) {
  const user = await requireUser();
  const params = await searchParams;
  const filters = readLeadFilters(params);
  const where = leadWhere(filters);

  const [total, campaigns] = await Promise.all([
    db().lead.count({ where }),
    db().campaign.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        forms: {
          orderBy: { createdAt: "asc" },
          select: { id: true, name: true },
        },
      },
    }),
  ]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(
    pages,
    Math.max(1, Math.trunc(Number(params.pagina)) || 1),
  );
  const leads = await db().lead.findMany({
    where,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    include: {
      campaign: { select: { name: true } },
      form: { select: { name: true } },
    },
  });
  const query = leadQuery(filters);

  return (
    <>
      <PageHeader title="Leads" description={plural(total, "lead", "leads")}>
        {user.role === "ADMIN" && (
          <Button asChild variant="outline">
            <a href={`/painel/leads/exportar${query}`} download>
              <Download aria-hidden="true" />
              Exportar CSV
            </a>
          </Button>
        )}
      </PageHeader>

      <form
        key={query}
        className="mb-6 grid items-end gap-3 rounded-xl border bg-card p-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <TextField
          id="q"
          name="q"
          label="Buscar"
          type="search"
          placeholder="Nome, e-mail, telefone ou cidade"
          defaultValue={filters.q}
        />
        <div className="grid gap-2">
          <Label htmlFor="campanha">Campanha</Label>
          <NativeSelect
            id="campanha"
            name="campanha"
            defaultValue={filters.campanha}
          >
            <option value="">Todas</option>
            {campaigns.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="formulario">Formulário</Label>
          <NativeSelect
            id="formulario"
            name="formulario"
            defaultValue={filters.formulario}
          >
            <option value="">Todos</option>
            {campaigns.map((campaign) => (
              <optgroup key={campaign.id} label={campaign.name}>
                {campaign.forms.map(({ id, name }) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </optgroup>
            ))}
          </NativeSelect>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="status">Status</Label>
          <NativeSelect id="status" name="status" defaultValue={filters.status}>
            <option value="">Todos</option>
            {Object.entries(leadStatuses).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </NativeSelect>
        </div>
        <TextField
          id="de"
          name="de"
          label="De"
          type="date"
          defaultValue={filters.de}
        />
        <TextField
          id="ate"
          name="ate"
          label="Até"
          type="date"
          defaultValue={filters.ate}
        />
        <div className="flex gap-2 sm:col-span-2 lg:col-span-3 lg:justify-end">
          <Button type="submit">Filtrar</Button>
          {query && (
            <Button asChild variant="ghost">
              <Link href="/painel/leads">Limpar</Link>
            </Button>
          )}
        </div>
      </form>

      {leads.length === 0 ? (
        <EmptyState>
          {query
            ? "Nenhum lead com esses filtros."
            : "Nenhum lead ainda. Eles aparecem aqui quando uma campanha usar a API."}
        </EmptyState>
      ) : (
        <div className="overflow-hidden rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Contato</TableHead>
                <TableHead>Campanha</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Recebido</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell className="max-w-56 truncate font-medium">
                    <Link
                      href={`/painel/leads/${lead.id}`}
                      className="underline-offset-4 hover:text-primary hover:underline"
                    >
                      {leadTitle(lead)}
                    </Link>
                  </TableCell>
                  <TableCell className="max-w-56 truncate text-muted-foreground">
                    {lead.phone ?? lead.email}
                  </TableCell>
                  <TableCell className="max-w-48 truncate">
                    {lead.campaign.name}
                    <span className="block truncate text-xs text-muted-foreground">
                      {lead.form.name}
                    </span>
                  </TableCell>
                  <TableCell>
                    <LeadStatusBadge status={lead.status} />
                  </TableCell>
                  <TableCell className="text-muted-foreground tabular-nums">
                    {formatDateTime(lead.createdAt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {pages > 1 && (
        <nav
          aria-label="Páginas"
          className="mt-4 flex items-center justify-between text-sm text-muted-foreground"
        >
          Página {page} de {pages}
          <div className="flex gap-2">
            {page > 1 && (
              <Button asChild variant="outline" size="sm">
                <Link href={`/painel/leads${leadQuery(filters, page - 1)}`}>
                  <ChevronLeft aria-hidden="true" />
                  Anterior
                </Link>
              </Button>
            )}
            {page < pages && (
              <Button asChild variant="outline" size="sm">
                <Link href={`/painel/leads${leadQuery(filters, page + 1)}`}>
                  Próxima
                  <ChevronRight aria-hidden="true" />
                </Link>
              </Button>
            )}
          </div>
        </nav>
      )}
    </>
  );
}
