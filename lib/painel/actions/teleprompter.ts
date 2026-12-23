"use server";

import { revalidatePath } from "next/cache";

import { requireUser } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import {
  type ActionResult,
  done,
  failure,
  hasPrismaCode,
  invalid,
  success,
} from "@/lib/painel/action-result";
import {
  backupSchema,
  folderSchema,
  idSchema,
  importScriptsSchema,
  scriptSchema,
} from "@/lib/schemas";

const HOME = "/painel/teleprompter";
const refresh = () => revalidatePath(HOME, "layout");

const FOLDER_GONE = "Esta pasta não existe mais.";

export async function createFolder(
  input: unknown,
): Promise<ActionResult<{ id: string }>> {
  await requireUser();
  const parsed = folderSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const folder = await db().scriptFolder.create({ data: parsed.data });
  refresh();
  return success({ id: folder.id });
}

export async function renameFolder(
  id: string,
  input: unknown,
): Promise<ActionResult> {
  await requireUser();
  const parsed = folderSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { count } = await db().scriptFolder.updateMany({
    where: { id: idSchema.parse(id) },
    data: parsed.data,
  });
  refresh();
  return count ? done : failure(FOLDER_GONE);
}

export async function deleteFolder(id: string): Promise<ActionResult> {
  await requireUser();
  await db().scriptFolder.deleteMany({ where: { id: idSchema.parse(id) } });
  refresh();
  return done;
}

export async function createScript(
  folderId: string,
  input: unknown,
): Promise<ActionResult> {
  await requireUser();
  const parsed = scriptSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  try {
    await db().script.create({
      data: { ...parsed.data, folderId: idSchema.parse(folderId) },
    });
  } catch (error) {
    if (hasPrismaCode(error, "P2003")) return failure(FOLDER_GONE);
    throw error;
  }
  refresh();
  return done;
}

/** `version` é a que a pessoa abriu; se mudou, alguém salvou antes dela. */
export async function updateScript(
  id: string,
  version: number,
  input: unknown,
): Promise<ActionResult> {
  await requireUser();
  const parsed = scriptSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { count } = await db().script.updateMany({
    where: { id: idSchema.parse(id), version: Number(version) },
    data: { ...parsed.data, version: { increment: 1 } },
  });
  if (!count) {
    return failure(
      "Outra pessoa alterou ou excluiu este roteiro. Copie seu texto e reabra a página.",
    );
  }
  refresh();
  return done;
}

export async function deleteScript(id: string): Promise<ActionResult> {
  await requireUser();
  await db().script.deleteMany({ where: { id: idSchema.parse(id) } });
  refresh();
  return done;
}

export async function importScripts(
  input: unknown,
): Promise<ActionResult<{ folderId: string }>> {
  await requireUser();
  const parsed = importScriptsSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { destination, scripts } = parsed.data;

  const folderId = await db().$transaction(async (tx) => {
    let id: string;
    if ("newFolder" in destination) {
      const folder = await tx.scriptFolder.create({
        data: { name: destination.newFolder },
      });
      id = folder.id;
    } else {
      const folder = await tx.scriptFolder.findUnique({
        where: { id: destination.folderId },
      });
      if (!folder) return null;
      id = folder.id;
    }
    await tx.script.createMany({ data: inOrder(id, scripts) });
    return id;
  });
  if (!folderId) return failure(FOLDER_GONE);
  refresh();
  return success({ folderId });
}

/** Um milissegundo entre cada um preserva a ordem do arquivo na listagem. */
function inOrder(folderId: string, scripts: { title: string; text: string }[]) {
  const start = Date.now();
  return scripts.map(({ title, text }, i) => ({
    folderId,
    title,
    text,
    createdAt: new Date(start + i),
  }));
}

/** Adiciona as pastas do backup sem mexer nas que já existem. */
export async function importBackup(
  json: string,
): Promise<ActionResult<{ folders: number; scripts: number }>> {
  await requireUser();
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return failure("Este texto não é um backup válido.");
  }
  const parsed = backupSchema.safeParse(raw);
  if (!parsed.success) return failure("Este texto não é um backup válido.");
  const { folders } = parsed.data;

  await db().$transaction(
    async (tx) => {
      for (const { name, scripts } of folders) {
        const folder = await tx.scriptFolder.create({ data: { name } });
        if (scripts.length) {
          await tx.script.createMany({ data: inOrder(folder.id, scripts) });
        }
      }
    },
    { timeout: 30_000 },
  );
  refresh();
  return success({
    folders: folders.length,
    scripts: folders.reduce((total, f) => total + f.scripts.length, 0),
  });
}
