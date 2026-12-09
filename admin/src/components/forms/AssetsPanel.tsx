"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, FileText, Film, Trash2, Upload } from "lucide-react";
import { deleteAsset, moveAsset, saveAssetAlt } from "@/actions/projects";
import { ACCEPT, type Slot } from "@/lib/project-doc";
import { btn, Card, inputCls, Notice } from "@/components/ui";

export type AssetView = { id: string; slot: string; path: string; name: string; mime: string; size: number; altEn: string; altAr: string };

const mb = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

function Thumb({ a }: { a: AssetView }) {
  if (a.mime.startsWith("image/")) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={a.path} alt={a.altEn || a.name} loading="lazy" className="h-28 w-full rounded-tile object-cover" />;
  }
  if (a.mime.startsWith("video/")) return <video src={a.path} controls preload="metadata" className="h-28 w-full rounded-tile bg-black object-cover" />;
  return (
    <a href={a.path} target="_blank" rel="noreferrer" className="flex h-28 items-center justify-center gap-2 rounded-tile bg-sand text-small font-semibold text-ink">
      <FileText aria-hidden className="size-5" /> Open PDF
    </a>
  );
}

function SlotBox({ projectId, slot, assets, canEdit }: { projectId: string; slot: Slot; assets: AssetView[]; canEdit: boolean }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const rule = ACCEPT[slot.accept];

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    const fd = new FormData();
    fd.set("projectId", projectId);
    fd.set("slot", slot.id);
    Array.from(files).forEach((f) => fd.append("files", f));
    try {
      const res = await fetch("/api/assets", { method: "POST", body: fd });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) setError(body.error ?? "Upload failed.");
      else router.refresh();
    } catch {
      setError("Upload failed. Check the connection and try again.");
    }
    setBusy(false);
    if (input.current) input.current.value = "";
  }

  return (
    <div className="rounded-tile border border-border bg-canvas p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 font-semibold text-ink">
            {slot.accept === "video" && <Film aria-hidden className="size-4 text-red-primary" />}
            {slot.label}
            <span className="text-caption font-normal text-subtle">{assets.length} {assets.length === 1 ? "file" : "files"}</span>
          </p>
          <p className="mt-0.5 text-caption text-subtle">
            {slot.hint} {rule.exts.join(" ")} · up to {rule.maxMb} MB.
          </p>
        </div>
        {canEdit && (
          <>
            <input ref={input} type="file" hidden multiple={slot.multi} accept={rule.exts.join(",")} onChange={(e) => upload(e.target.files)} />
            <button type="button" className={btn.secondary} disabled={busy} onClick={() => input.current?.click()}>
              <Upload aria-hidden className="size-4" />
              {busy ? "Uploading…" : assets.length && !slot.multi ? "Replace" : "Upload"}
            </button>
          </>
        )}
      </div>
      {error && (
        <div className="mt-3">
          <Notice tone="error">{error}</Notice>
        </div>
      )}
      {assets.length > 0 && (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assets.map((a) => (
            <li key={a.id} className="space-y-2 rounded-tile bg-white p-3 shadow-sm">
              <Thumb a={a} />
              <p className="truncate text-caption text-ink" title={a.name}>
                {a.name} <span className="text-subtle">· {mb(a.size)}</span>
              </p>
              {a.mime.startsWith("image/") && (
                <form action={saveAssetAlt} className="space-y-1.5">
                  <input type="hidden" name="id" value={a.id} />
                  <input name="altEn" defaultValue={a.altEn} placeholder="Alt text (English)" onBlur={(e) => e.currentTarget.form?.requestSubmit()} className={`${inputCls} !py-1.5 !text-caption`} disabled={!canEdit} />
                  <input name="altAr" dir="rtl" defaultValue={a.altAr} placeholder="النص البديل (عربي)" onBlur={(e) => e.currentTarget.form?.requestSubmit()} className={`${inputCls} !py-1.5 !text-caption`} disabled={!canEdit} />
                </form>
              )}
              {canEdit && (
                <div className="flex items-center gap-1">
                  {slot.multi && (
                    <>
                      {(["up", "down"] as const).map((dir) => (
                        <form key={dir} action={moveAsset}>
                          <input type="hidden" name="id" value={a.id} />
                          <input type="hidden" name="dir" value={dir} />
                          <button className={btn.ghost} aria-label={`Move ${dir}`}>{dir === "up" ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}</button>
                        </form>
                      ))}
                    </>
                  )}
                  <form action={deleteAsset} className="ms-auto">
                    <input type="hidden" name="id" value={a.id} />
                    <button className={btn.danger}>
                      <Trash2 aria-hidden className="size-4" /> Remove
                    </button>
                  </form>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function AssetsPanel({ projectId, slots, assets, canEdit }: { projectId: string; slots: Slot[]; assets: AssetView[]; canEdit: boolean }) {
  const groups = [...new Set(slots.map((s) => s.group))];
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <Card key={g} title={g}>
          <div className="space-y-4">
            {slots.filter((s) => s.group === g).map((s) => (
              <SlotBox key={s.id} projectId={projectId} slot={s} assets={assets.filter((a) => a.slot === s.id)} canEdit={canEdit} />
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
