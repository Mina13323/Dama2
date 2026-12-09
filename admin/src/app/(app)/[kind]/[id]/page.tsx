import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { can } from "@/lib/roles";
import { kindByRoute } from "@/lib/content";
import { parseDoc, slotsFor } from "@/lib/project-doc";
import { ContentForm } from "@/components/forms/ContentForm";
import { ProjectEditor } from "@/components/forms/ProjectEditor";
import { AssetsPanel } from "@/components/forms/AssetsPanel";
import { Notice, PageTitle } from "@/components/ui";

export default async function EditContent({ params, searchParams }: { params: Promise<{ kind: string; id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const { kind, id } = await params;
  const cfg = kindByRoute(kind);
  if (!cfg) notFound();
  const me = await requireUser();
  const item = await prisma.contentItem.findUnique({ where: { id }, include: { doc: true, assets: { orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] } } });
  if (!item || item.kind !== cfg.kind) notFound();
  const canEdit = can.editContent(me.role);
  const isProject = cfg.kind === "PROJECT";
  const doc = parseDoc(item.doc?.data);
  const saved = (await searchParams).saved;

  return (
    <>
      <PageTitle eyebrow={cfg.plural} title={`Edit ${cfg.singular}`} description={item.titleEn} />
      {saved && (
        <div className="mb-6">
          <Notice tone="success">Created. Now fill in the structure and upload the project&apos;s files below.</Notice>
        </div>
      )}
      {isProject && (
        <nav aria-label="On this page" className="sticky top-2 z-20 mb-6 flex flex-wrap gap-2 rounded-full border border-border bg-white/95 p-2 text-small shadow-card backdrop-blur">
          {[["basics", "Basics"], ["structure", "Structure"], ["files", "Files & images"]].map(([h, l]) => (
            <a key={h} href={`#${h}`} className="rounded-full px-4 py-1.5 font-semibold text-ink-soft hover:bg-sand">{l}</a>
          ))}
        </nav>
      )}
      <div className="space-y-10">
        <section id="basics" className="scroll-mt-20">
          <fieldset disabled={!canEdit} className="border-0 p-0">
            <ContentForm cfg={cfg} item={{ ...item, date: item.date ? item.date.toISOString().slice(0, 10) : "" }} />
          </fieldset>
        </section>
        {isProject && (
          <>
            <section id="structure" className="scroll-mt-20">
              <h2 className="mb-4 font-display text-title-sm text-ink">Structure</h2>
              <ProjectEditor projectId={item.id} initial={doc} canEdit={canEdit} />
            </section>
            <section id="files" className="scroll-mt-20">
              <h2 className="mb-1 font-display text-title-sm text-ink">Files & images</h2>
              <p className="mb-4 max-w-2xl text-body-sm text-muted">Upload the project&apos;s images, plans, films and documents into their places. Slots follow the structure above.</p>
              <AssetsPanel
                projectId={item.id}
                slots={slotsFor(doc)}
                canEdit={canEdit}
                assets={item.assets.map((a) => ({ id: a.id, slot: a.slot, path: a.path, name: a.name, mime: a.mime, size: a.size, altEn: a.altEn, altAr: a.altAr }))}
              />
            </section>
          </>
        )}
      </div>
    </>
  );
}
