import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { prisma } from "@/lib/db";
import { audit } from "@/lib/audit";
import { can } from "@/lib/roles";
import { getCurrentUser } from "@/lib/session";
import { UPLOAD_DIR, removeFile, safeName } from "@/lib/media";
import { ACCEPT, parseDoc, slotsFor } from "@/lib/project-doc";

/** Upload one or more files into a project slot. Editors and admins only. */
export async function POST(req: Request) {
  const me = await getCurrentUser();
  if (!me || !can.editContent(me.role)) return Response.json({ error: "Not allowed." }, { status: 403 });

  const form = await req.formData();
  const projectId = String(form.get("projectId") ?? "");
  const slotId = String(form.get("slot") ?? "");
  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (!files.length) return Response.json({ error: "Choose a file." }, { status: 400 });

  const project = await prisma.contentItem.findUnique({ where: { id: projectId }, include: { doc: true } });
  if (!project || project.kind !== "PROJECT") return Response.json({ error: "Project not found." }, { status: 404 });
  const slot = slotsFor(parseDoc(project.doc?.data)).find((s) => s.id === slotId);
  if (!slot) return Response.json({ error: "Unknown slot. Save the project structure first." }, { status: 400 });

  const rule = ACCEPT[slot.accept];
  for (const f of files) {
    const ext = path.extname(f.name).toLowerCase();
    if (!(rule.exts as readonly string[]).includes(ext) || !(rule.mimes as readonly string[]).includes(f.type)) return Response.json({ error: `${f.name}: only ${rule.exts.join(", ")} files go here.` }, { status: 400 });
    if (f.size > rule.maxMb * 1024 * 1024) return Response.json({ error: `${f.name} is larger than ${rule.maxMb} MB.` }, { status: 400 });
  }

  if (!slot.multi) {
    const old = await prisma.projectAsset.findMany({ where: { projectId, slot: slotId } });
    for (const o of old) await removeFile(o.path);
    await prisma.projectAsset.deleteMany({ where: { projectId, slot: slotId } });
  }
  const last = await prisma.projectAsset.aggregate({ where: { projectId, slot: slotId }, _max: { sortOrder: true } });
  let order = (last._max.sortOrder ?? -1) + 1;

  const dir = path.join(UPLOAD_DIR, projectId);
  await mkdir(dir, { recursive: true });
  for (const f of slot.multi ? files : files.slice(0, 1)) {
    const stored = `${randomBytes(6).toString("hex")}-${safeName(f.name)}`;
    await writeFile(path.join(dir, stored), Buffer.from(await f.arrayBuffer()));
    await prisma.projectAsset.create({
      data: { projectId, slot: slotId, path: `/media/u/${projectId}/${stored}`, name: f.name.slice(0, 200), mime: f.type, size: f.size, sortOrder: order++ },
    });
  }
  await audit("content.updated", { userId: me.id, entity: "project", entityId: projectId, meta: { title: project.titleEn, upload: slotId, files: files.length } });
  return Response.json({ ok: true });
}
