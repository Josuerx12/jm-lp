"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin, requireUser } from "@/lib/auth/dal";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { db } from "@/lib/db";
import {
  type ActionResult,
  done,
  failure,
  hasPrismaCode,
  invalid,
} from "@/lib/painel/action-result";
import { consumeLimit } from "@/lib/rate-limit";
import {
  changePasswordSchema,
  createUserSchema,
  idSchema,
  resetPasswordSchema,
  roleSchema,
} from "@/lib/schemas";

const refresh = () => revalidatePath("/painel/usuarios");

export async function createUser(input: unknown): Promise<ActionResult> {
  await requireAdmin();
  const parsed = createUserSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { password, ...data } = parsed.data;
  try {
    await db().user.create({
      data: { ...data, passwordHash: await hashPassword(password) },
    });
  } catch (error) {
    if (hasPrismaCode(error, "P2002")) {
      return failure("Já existe um usuário com este e-mail.");
    }
    throw error;
  }
  refresh();
  return done;
}

/**
 * Ninguém altera o próprio acesso por aqui: assim sempre resta ao menos um
 * administrador ativo.
 */
const OWN_ACCOUNT = failure("Você não pode alterar o seu próprio acesso.");

export async function setUserActive(
  id: string,
  active: boolean,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (id === admin.id) return OWN_ACCOUNT;
  await db().user.updateMany({
    where: { id: idSchema.parse(id) },
    data: { active: active === true, sessionVersion: { increment: 1 } },
  });
  refresh();
  return done;
}

export async function setUserRole(
  id: string,
  role: string,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (id === admin.id) return OWN_ACCOUNT;
  await db().user.updateMany({
    where: { id: idSchema.parse(id) },
    data: { role: roleSchema.parse(role) },
  });
  refresh();
  return done;
}

export async function resetPassword(
  id: string,
  input: unknown,
): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (id === admin.id) return failure("Use a tela Minha conta.");
  const parsed = resetPasswordSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  await db().user.updateMany({
    where: { id: idSchema.parse(id) },
    data: {
      passwordHash: await hashPassword(parsed.data.password),
      sessionVersion: { increment: 1 },
    },
  });
  return done;
}

export async function changeOwnPassword(input: unknown): Promise<ActionResult> {
  const { id } = await requireUser();
  const parsed = changePasswordSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const allowed = await consumeLimit({
    scope: "trocar-senha",
    id,
    max: 10,
    windowSeconds: 15 * 60,
  });
  if (!allowed) return failure("Muitas tentativas. Aguarde 15 minutos.");

  const { passwordHash } = await db().user.findUniqueOrThrow({
    where: { id },
    select: { passwordHash: true },
  });
  if (!(await verifyPassword(parsed.data.current, passwordHash))) {
    return failure("A senha atual está incorreta.");
  }
  await db().user.update({
    where: { id },
    data: {
      passwordHash: await hashPassword(parsed.data.password),
      sessionVersion: { increment: 1 },
    },
  });
  return done;
}
