"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { type ActionResult, done, invalid } from "@/lib/painel/action-result";
import { idSchema, leadUpdateSchema } from "@/lib/schemas";

const refresh = () => revalidatePath("/painel", "layout");

export async function updateLead(
  id: string,
  input: unknown,
): Promise<ActionResult> {
  await requireAdmin();
  const parsed = leadUpdateSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  await db().lead.updateMany({
    where: { id: idSchema.parse(id) },
    data: { status: parsed.data.status, notes: parsed.data.notes || null },
  });
  refresh();
  return done;
}

/** Exclusão definitiva, para atender pedidos da LGPD. */
export async function deleteLead(id: string): Promise<ActionResult> {
  await requireAdmin();
  await db().lead.deleteMany({ where: { id: idSchema.parse(id) } });
  refresh();
  return done;
}
