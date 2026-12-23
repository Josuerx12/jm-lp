import type { Prisma } from "@/lib/generated/prisma/client";
import { startOfDay } from "@/lib/painel/format";
import { leadStatusSchema } from "@/lib/schemas";

type Params = Record<string, string | string[] | undefined>;

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 24 * 60 * 60 * 1000;

const readDay = (value: string) =>
  DAY.test(value) && !Number.isNaN(+startOfDay(value)) ? value : "";

/** Lê os filtros da URL; valores inválidos são ignorados. */
export function readLeadFilters(params: Params) {
  const text = (name: string) => {
    const value = params[name];
    return typeof value === "string" ? value.trim().slice(0, 200) : "";
  };
  const status = leadStatusSchema.safeParse(text("status"));
  return {
    q: text("q"),
    campanha: text("campanha"),
    formulario: text("formulario"),
    status: status.success ? status.data : ("" as const),
    de: readDay(text("de")),
    ate: readDay(text("ate")),
  };
}

export type LeadFilters = ReturnType<typeof readLeadFilters>;

export function leadWhere(filters: LeadFilters): Prisma.LeadWhereInput {
  const { q, campanha, formulario, status, de, ate } = filters;
  return {
    ...(campanha && { campaignId: campanha }),
    ...(formulario && { formId: formulario }),
    ...(status && { status }),
    ...((de || ate) && {
      createdAt: {
        ...(de && { gte: startOfDay(de) }),
        ...(ate && { lt: new Date(+startOfDay(ate) + DAY_MS) }),
      },
    }),
    ...(q && {
      OR: (["name", "email", "phone", "city"] as const).map((field) => ({
        [field]: { contains: q },
      })),
    }),
  };
}

/** Query string com os filtros preenchidos e, se for o caso, a página. */
export function leadQuery(filters: LeadFilters, page = 1) {
  const params = new URLSearchParams(
    Object.entries(filters).filter(([, value]) => value),
  );
  if (page > 1) params.set("pagina", String(page));
  const query = params.toString();
  return query && `?${query}`;
}
