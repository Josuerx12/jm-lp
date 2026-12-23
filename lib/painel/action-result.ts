import type { z } from "zod";

export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export const success = <T>(data: T): ActionResult<T> => ({ ok: true, data });
export const done: ActionResult = { ok: true, data: undefined };

export const failure = (error: string) => ({ ok: false, error }) as const;

export const invalid = (error: z.ZodError) =>
  failure(error.issues[0]?.message ?? "Dados inválidos.");

/** Código de erro do Prisma (P2002 = valor único repetido, P2025 = não existe). */
export const hasPrismaCode = (error: unknown, code: string) =>
  error instanceof Error && "code" in error && error.code === code;
