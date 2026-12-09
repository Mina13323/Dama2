import { notFound } from "next/navigation";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { can } from "@/lib/roles";
import { kindByRoute } from "@/lib/content";
import { deleteContent, setStatus } from "@/actions/content";
import { Badge, Card, Notice, PageTitle, btn, formatDateTime } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ kind: string }> }) {
  const cfg = kindByRoute((await params).kind);
  return { title: cfg?.plural ?? "Content" };
}

export default async function ContentList({ params, searchParams }: { params: Promise<{ kind: string }>; searchParams: Promise<{ saved?: string }> }) {
  const cfg = kindByRoute((await params).kind);
  if (!cfg) notFound();
  const me = await requireUser();
  const items = await prisma.contentItem.findMany({ where: { kind: cfg.kind }, orderBy: { updatedAt: "desc" } });
  const editable = can.editContent(me.role);
  const saved = (await searchParams).saved;

  return (
    <>
      <PageTitle eyebrow="Content" title={cfg.plural} description={`Every ${cfg.singular} is written in English and Arabic. Drafts stay private until you publish them.`} />
      {saved && (
        <div className="mb-6">
          <Notice tone="success">Saved.</Notice>
        </div>
      )}
      <Card
        title={`${items.length} ${items.length === 1 ? cfg.singular : cfg.plural.toLowerCase()}`}
        actions={
          editable && (
            <Link href={`/${cfg.route}/new`} className={btn.primary}>
              <Plus aria-hidden className="size-4" />
              New {cfg.singular}
            </Link>
          )
        }
      >
        {items.length === 0 ? (
          <p className="text-small text-muted">Nothing here yet.</p>
        ) : (
          <div className="-mx-2 overflow-x-auto">
            <table className="w-full min-w-[720px] text-small">
              <thead>
                <tr className="border-b border-border text-caption text-subtle">
                  <th className="px-2 py-2 text-start font-semibold">Title</th>
                  <th className="px-2 py-2 text-start font-semibold">{cfg.categoryLabel}</th>
                  <th className="px-2 py-2 text-start font-semibold">Status</th>
                  <th className="px-2 py-2 text-start font-semibold">Updated</th>
                  <th className="px-2 py-2" />
                </tr>
              </thead>
              <tbody>
                {items.map((it) => (
                  <tr key={it.id} className="border-b border-border last:border-0">
                    <td className="px-2 py-3">
                      <p className="font-semibold text-ink">{it.titleEn}</p>
                      <p className="text-caption text-subtle" dir="rtl">
                        {it.titleAr}
                      </p>
                    </td>
                    <td className="px-2 py-3 text-muted">{it.category ?? "—"}</td>
                    <td className="px-2 py-3">
                      <Badge tone={it.status === "PUBLISHED" ? "green" : "neutral"}>{it.status === "PUBLISHED" ? "Published" : "Draft"}</Badge>
                    </td>
                    <td className="px-2 py-3 text-caption text-subtle">{formatDateTime(it.updatedAt)}</td>
                    <td className="px-2 py-3">
                      {editable && (
                        <div className="flex flex-wrap justify-end gap-1">
                          <Link href={`/${cfg.route}/${it.id}`} className={btn.ghost}>
                            <Pencil aria-hidden className="size-3.5" />
                            Edit
                          </Link>
                          <form action={setStatus}>
                            <input type="hidden" name="id" value={it.id} />
                            <input type="hidden" name="status" value={it.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED"} />
                            <button type="submit" className={btn.ghost}>
                              {it.status === "PUBLISHED" ? "Unpublish" : "Publish"}
                            </button>
                          </form>
                          <form action={deleteContent}>
                            <input type="hidden" name="id" value={it.id} />
                            <button type="submit" className={btn.danger}>
                              <Trash2 aria-hidden className="size-3.5" />
                              Delete
                            </button>
                          </form>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
