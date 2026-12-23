import "server-only";

import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { cache } from "react";

import { authOptions } from "@/lib/auth/options";
import { db } from "@/lib/db";

/**
 * Usuário da sessão, conferido no banco: quem foi desativado ou teve a senha
 * trocada perde o acesso na hora, mesmo com um cookie ainda válido.
 */
export const getCurrentUser = cache(async () => {
  const session = await getServerSession(authOptions);
  if (!session?.userId) return null;
  const user = await db().user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      active: true,
      sessionVersion: true,
    },
  });
  if (!user?.active || user.sessionVersion !== session.sessionVersion) {
    return null;
  }
  return user;
});

/** Obrigatório em toda página, action e rota do painel. */
export async function requireUser() {
  return (await getCurrentUser()) ?? redirect("/login");
}

export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "ADMIN") redirect("/painel");
  return user;
}
