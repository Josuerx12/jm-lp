"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";

import { generateApiKey } from "@/lib/api-keys";
import { requireAdmin } from "@/lib/auth/dal";
import { db } from "@/lib/db";
import { toStoredFields } from "@/lib/forms/fields";
import {
  type ActionResult,
  done,
  failure,
  hasPrismaCode,
  invalid,
  success,
} from "@/lib/painel/action-result";
import {
  apiKeySchema,
  campaignSchema,
  formSchema,
  idSchema,
  newCampaignSchema,
  parseOrigins,
} from "@/lib/schemas";

const refresh = () => revalidatePath("/painel/campanhas", "layout");

const slugify = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80) || "campanha";

/** Cria a campanha já com o primeiro formulário. */
export async function createCampaign(
  input: unknown,
): Promise<ActionResult<{ id: string; formId: string }>> {
  await requireAdmin();
  const parsed = newCampaignSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { name, origins, formName, fields } = parsed.data;
  const slug = slugify(name);

  const create = (value: string) =>
    db().campaign.create({
      data: {
        name,
        slug: value,
        allowedOrigins: parseOrigins(origins).origins,
        forms: { create: { name: formName, fields: toStoredFields(fields) } },
      },
      include: { forms: { select: { id: true } } },
    });
  let campaign: Awaited<ReturnType<typeof create>>;
  try {
    campaign = await create(slug);
  } catch (error) {
    if (!hasPrismaCode(error, "P2002")) throw error;
    campaign = await create(`${slug}-${randomBytes(3).toString("hex")}`);
  }
  refresh();
  return success({ id: campaign.id, formId: campaign.forms[0].id });
}

export async function updateCampaign(
  id: string,
  input: unknown,
): Promise<ActionResult> {
  await requireAdmin();
  const parsed = campaignSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { name, origins } = parsed.data;
  await db().campaign.updateMany({
    where: { id: idSchema.parse(id) },
    data: { name, allowedOrigins: parseOrigins(origins).origins },
  });
  refresh();
  return done;
}

export async function setCampaignArchived(
  id: string,
  archived: boolean,
): Promise<ActionResult> {
  await requireAdmin();
  await db().campaign.updateMany({
    where: { id: idSchema.parse(id) },
    data: { archivedAt: archived === true ? new Date() : null },
  });
  refresh();
  return done;
}

export async function createForm(
  campaignId: string,
  input: unknown,
): Promise<ActionResult<{ id: string }>> {
  await requireAdmin();
  const parsed = formSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  try {
    const form = await db().form.create({
      data: {
        campaignId: idSchema.parse(campaignId),
        name: parsed.data.formName,
        fields: toStoredFields(parsed.data.fields),
      },
    });
    refresh();
    return success({ id: form.id });
  } catch (error) {
    if (hasPrismaCode(error, "P2003")) {
      return failure("Esta campanha não existe mais.");
    }
    throw error;
  }
}

export async function updateForm(
  id: string,
  input: unknown,
): Promise<ActionResult> {
  await requireAdmin();
  const parsed = formSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { count } = await db().form.updateMany({
    where: { id: idSchema.parse(id) },
    data: {
      name: parsed.data.formName,
      fields: toStoredFields(parsed.data.fields),
    },
  });
  refresh();
  return count ? done : failure("Este formulário não existe mais.");
}

/** Só sem leads: o banco recusa apagar um formulário que já recebeu algum. */
export async function deleteForm(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    await db().form.deleteMany({ where: { id: idSchema.parse(id) } });
  } catch (error) {
    if (hasPrismaCode(error, "P2003")) {
      return failure(
        "Este formulário já recebeu leads. Revogue as chaves para desativá-lo.",
      );
    }
    throw error;
  }
  refresh();
  return done;
}

/** A chave completa só existe nesta resposta; no banco fica o hash. */
export async function createApiKey(
  formId: string,
  input: unknown,
): Promise<ActionResult<{ key: string }>> {
  await requireAdmin();
  const parsed = apiKeySchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { key, prefix, keyHash } = generateApiKey();
  try {
    await db().apiKey.create({
      data: {
        formId: idSchema.parse(formId),
        name: parsed.data.name,
        prefix,
        keyHash,
      },
    });
  } catch (error) {
    if (hasPrismaCode(error, "P2003")) {
      return failure("Este formulário não existe mais.");
    }
    throw error;
  }
  refresh();
  return success({ key });
}

export async function revokeApiKey(id: string): Promise<ActionResult> {
  await requireAdmin();
  await db().apiKey.updateMany({
    where: { id: idSchema.parse(id), revokedAt: null },
    data: { revokedAt: new Date() },
  });
  refresh();
  return done;
}
