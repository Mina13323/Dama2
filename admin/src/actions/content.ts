"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { audit } from "@/lib/audit";
import { fieldErrors, type FormState } from "@/lib/forms";
import { can } from "@/lib/roles";
import { getCurrentUser } from "@/lib/session";
import { kindByRoute, slugify } from "@/lib/content";

async function requireEditor() {
  const me = await getCurrentUser();
  if (!me || !can.editContent(me.role)) throw new Error("Not allowed.");
  return me;
}

const text = (min: number, max: number, msg: string) => z.string().trim().min(min, msg).max(max);
const optional = z.string().trim().max(500).optional().transform((v) => v || null);

const schema = z.object({
  titleEn: text(2, 200, "Enter the English title."),
  titleAr: text(2, 200, "Enter the Arabic title."),
  slug: z.string().trim().max(120).optional(),
  summaryEn: text(2, 600, "Enter the English summary."),
  summaryAr: text(2, 600, "Enter the Arabic summary."),
  bodyEn: text(2, 20000, "Enter the English text."),
  bodyAr: text(2, 20000, "Enter the Arabic text."),
  category: optional,
  location: optional,
  jobType: optional,
  imageUrl: optional,
  date: z.string().optional().transform((v) => (v ? new Date(v) : null)),
});

export async function saveContent(_: FormState, formData: FormData): Promise<FormState> {
  const me = await requireEditor();
  const cfg = kindByRoute(String(formData.get("route")));
  if (!cfg) return { message: "Unknown section." };
  const id = String(formData.get("id") ?? "");
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: fieldErrors(parsed.error), message: "Please fix the highlighted fields." };
  const { slug: rawSlug, ...data } = parsed.data;
  const slug = slugify(rawSlug || data.titleEn);
  if (!slug) return { errors: { slug: "Use letters or numbers in the web address." } };

  const clash = await prisma.contentItem.findFirst({ where: { kind: cfg.kind, slug, NOT: id ? { id } : undefined } });
  if (clash) return { errors: { slug: "Another item already uses this web address." } };

  const payload = { ...data, slug, updatedById: me.id };
  const item = id
    ? await prisma.contentItem.update({ where: { id }, data: payload })
    : await prisma.contentItem.create({ data: { ...payload, kind: cfg.kind } });
  await audit(id ? "content.updated" : "content.created", { userId: me.id, entity: cfg.kind.toLowerCase(), entityId: item.id, meta: { title: item.titleEn } });
  revalidatePath(`/${cfg.route}`);
  redirect(!id && cfg.route === "projects" ? `/projects/${item.id}?saved=1` : `/${cfg.route}?saved=1`);
}

export async function setStatus(formData: FormData) {
  const me = await requireEditor();
  const id = String(formData.get("id") ?? "");
  const status = formData.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT";
  const item = await prisma.contentItem.update({ where: { id }, data: { status, updatedById: me.id } });
  await audit(status === "PUBLISHED" ? "content.published" : "content.unpublished", { userId: me.id, entity: item.kind.toLowerCase(), entityId: id, meta: { title: item.titleEn } });
  revalidatePath("/projects");
  revalidatePath("/news");
  revalidatePath("/careers");
}

export async function deleteContent(formData: FormData) {
  const me = await requireEditor();
  const id = String(formData.get("id") ?? "");
  const item = await prisma.contentItem.findUnique({ where: { id } });
  if (!item) return;
  await prisma.contentItem.delete({ where: { id } });
  await audit("content.deleted", { userId: me.id, entity: item.kind.toLowerCase(), entityId: id, meta: { title: item.titleEn } });
  revalidatePath("/projects");
  revalidatePath("/news");
  revalidatePath("/careers");
}
