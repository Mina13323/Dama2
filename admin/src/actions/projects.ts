"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { audit } from "@/lib/audit";
import { type FormState } from "@/lib/forms";
import { can } from "@/lib/roles";
import { getCurrentUser } from "@/lib/session";
import { removeFile } from "@/lib/media";
import { projectDocSchema } from "@/lib/project-doc";

async function requireEditor() {
  const me = await getCurrentUser();
  if (!me || !can.editContent(me.role)) throw new Error("Not allowed.");
  return me;
}

export async function saveProjectDoc(projectId: string, json: string): Promise<FormState> {
  const me = await requireEditor();
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return { message: "Could not read the form data." };
  }
  const parsed = projectDocSchema.safeParse(raw);
  if (!parsed.success) {
    const i = parsed.error.issues[0];
    return { message: `Check "${i.path.join(" › ")}": ${i.message}` };
  }
  const d = parsed.data;
  const dup = (ids: string[]) => ids.find((id, n) => !id.trim() || !/^[a-z0-9-]+$/.test(id) || ids.indexOf(id) !== n);
  for (const [label, ids] of [["apartment types", d.models.map((m) => m.id)], ["floors", d.floors.map((f) => f.id)], ["galleries", d.galleries.map((g) => g.id)], ["films", d.films.map((f) => f.id)], ["sections", d.sections.map((s) => s.id)]] as const) {
    const bad = dup([...ids]);
    if (bad !== undefined) return { message: `IDs in ${label} must be unique and use lower-case letters, numbers and dashes${bad ? ` ("${bad}")` : ""}.` };
  }
  const project = await prisma.contentItem.findUnique({ where: { id: projectId } });
  if (!project || project.kind !== "PROJECT") return { message: "Project not found." };
  const data = JSON.stringify(d);
  await prisma.projectDoc.upsert({ where: { projectId }, update: { data }, create: { projectId, data } });
  await prisma.contentItem.update({ where: { id: projectId }, data: { updatedById: me.id } });
  await audit("content.updated", { userId: me.id, entity: "project", entityId: projectId, meta: { title: project.titleEn, part: "structure" } });
  revalidatePath(`/projects/${projectId}`);
  return { ok: true, message: "Project structure saved." };
}

export async function saveAssetAlt(formData: FormData) {
  await requireEditor();
  const id = String(formData.get("id") ?? "");
  await prisma.projectAsset.update({ where: { id }, data: { altEn: String(formData.get("altEn") ?? "").slice(0, 300), altAr: String(formData.get("altAr") ?? "").slice(0, 300) } });
}

export async function deleteAsset(formData: FormData) {
  const me = await requireEditor();
  const a = await prisma.projectAsset.findUnique({ where: { id: String(formData.get("id") ?? "") } });
  if (!a) return;
  await prisma.projectAsset.delete({ where: { id: a.id } });
  await removeFile(a.path);
  await audit("content.updated", { userId: me.id, entity: "project", entityId: a.projectId, meta: { removed: a.name, slot: a.slot } });
  revalidatePath(`/projects/${a.projectId}`);
}

export async function moveAsset(formData: FormData) {
  await requireEditor();
  const a = await prisma.projectAsset.findUnique({ where: { id: String(formData.get("id") ?? "") } });
  if (!a) return;
  const list = await prisma.projectAsset.findMany({ where: { projectId: a.projectId, slot: a.slot }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  const i = list.findIndex((x) => x.id === a.id);
  const j = formData.get("dir") === "up" ? i - 1 : i + 1;
  if (j < 0 || j >= list.length) return;
  [list[i], list[j]] = [list[j], list[i]];
  await prisma.$transaction(list.map((x, n) => prisma.projectAsset.update({ where: { id: x.id }, data: { sortOrder: n } })));
  revalidatePath(`/projects/${a.projectId}`);
}
