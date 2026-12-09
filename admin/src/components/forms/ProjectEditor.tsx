"use client";

import { useState, useTransition, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import { saveProjectDoc } from "@/actions/projects";
import { AMENITY_ICONS, CATEGORIES, FACT_ICONS, PART_TYPES, type ProjectDoc } from "@/lib/project-doc";
import { btn, Card, inputCls, Notice } from "@/components/ui";


function T({ label, value, onChange, ar, area, hint, mono }: { label: string; value: string; onChange: (v: string) => void; ar?: boolean; area?: number; hint?: string; mono?: boolean }) {
  const common = { value, dir: ar ? ("rtl" as const) : undefined, className: `${inputCls} ${mono ? "font-mono text-caption" : ""}`, onChange: (e: { target: { value: string } }) => onChange(e.target.value) };
  return (
    <label className="block">
      <span className="text-small font-semibold text-ink">{label}</span>
      <span className="mt-1.5 block">{area ? <textarea {...common} rows={area} /> : <input {...common} />}</span>
      {hint && <span className="mt-1 block text-caption text-subtle">{hint}</span>}
    </label>
  );
}

function Select<V extends string>({ label, value, options, onChange }: { label: string; value: V; options: readonly V[]; onChange: (v: V) => void }) {
  return (
    <label className="block">
      <span className="text-small font-semibold text-ink">{label}</span>
      <select className={`${inputCls} mt-1.5`} value={value} onChange={(e) => onChange(e.target.value as V)}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

/** Generic list with add / remove / reorder. */
function Rows<I>({ items, set, blank, render, addLabel }: { items: I[]; set: (n: I[]) => void; blank: () => I; render: (it: I, up: (p: Partial<I>) => void, n: number) => ReactNode; addLabel: string }) {
  const move = (i: number, d: number) => {
    const n = [...items];
    const j = i + d;
    if (j < 0 || j >= n.length) return;
    [n[i], n[j]] = [n[j], n[i]];
    set(n);
  };
  return (
    <div className="space-y-4">
      {items.map((it, i) => (
        <div key={i} className="rounded-tile border border-border bg-canvas p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-caption font-semibold text-subtle">#{i + 1}</span>
            <span className="flex gap-1">
              <button type="button" className={btn.ghost} onClick={() => move(i, -1)} aria-label="Move up"><ArrowUp className="size-4" /></button>
              <button type="button" className={btn.ghost} onClick={() => move(i, 1)} aria-label="Move down"><ArrowDown className="size-4" /></button>
              <button type="button" className={btn.danger} onClick={() => set(items.filter((_, k) => k !== i))} aria-label="Remove"><Trash2 className="size-4" /></button>
            </span>
          </div>
          {render(it, (p) => set(items.map((x, k) => (k === i ? { ...x, ...p } : x))), i)}
        </div>
      ))}
      <button type="button" className={btn.secondary} onClick={() => set([...items, blank()])}>
        <Plus aria-hidden className="size-4" />
        {addLabel}
      </button>
    </div>
  );
}

const Two = ({ children }: { children: ReactNode }) => <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export function ProjectEditor({ projectId, initial, canEdit }: { projectId: string; initial: ProjectDoc; canEdit: boolean }) {
  const [d, setD] = useState<ProjectDoc>(initial);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const patch = (p: Partial<ProjectDoc>) => setD((x) => ({ ...x, ...p }));
  const copy = (lang: "en" | "ar", p: Partial<ProjectDoc["copy"]["en"]>) => setD((x) => ({ ...x, copy: { ...x.copy, [lang]: { ...x.copy[lang], ...p } } }));
  const lang = (l: "en" | "ar") => ({ ar: l === "ar" });

  const save = () =>
    start(async () => {
      const r = await saveProjectDoc(projectId, JSON.stringify(d));
      setMsg({ ok: !!r.ok, text: r.message ?? "Saved." });
    });

  return (
    <div className="space-y-6">
      <fieldset disabled={!canEdit} className="space-y-6 border-0 p-0">
        <Card title="Project page" description="Names, type and the text on the project page. English on the left, Arabic on the right.">
          <div className="space-y-5">
            <Two>
              <T label="Name in navigation (EN)" value={d.nav.en} onChange={(v) => patch({ nav: { ...d.nav, en: v } })} />
              <T label="Name in navigation (AR)" ar value={d.nav.ar} onChange={(v) => patch({ nav: { ...d.nav, ar: v } })} />
              <T label="Page tagline (EN)" value={d.hubTagline.en} onChange={(v) => patch({ hubTagline: { ...d.hubTagline, en: v } })} hint="One line under the hero image." />
              <T label="Page tagline (AR)" ar value={d.hubTagline.ar} onChange={(v) => patch({ hubTagline: { ...d.hubTagline, ar: v } })} />
            </Two>
            <Two>
              <T label="Map link" value={d.mapUrl} onChange={(v) => patch({ mapUrl: v })} hint="Google Maps share link." />
              <div className="space-y-2">
                <span className="text-small font-semibold text-ink">Categories</span>
                <div className="flex flex-wrap gap-4 pt-1">
                  {CATEGORIES.map((c) => (
                    <label key={c} className="flex items-center gap-2 text-small">
                      <input type="checkbox" checked={d.categories.includes(c)} onChange={(e) => patch({ categories: e.target.checked ? [...d.categories, c] : d.categories.filter((x) => x !== c) })} />
                      {c}
                    </label>
                  ))}
                </div>
                <label className="flex items-center gap-2 pt-2 text-small">
                  <input type="checkbox" checked={d.featured} onChange={(e) => patch({ featured: e.target.checked })} />
                  Featured project (home page and first in the menu)
                </label>
              </div>
            </Two>
            <Two>
              {(["en", "ar"] as const).map((l) => (
                <div key={l} className="space-y-4">
                  <T label="Location" {...lang(l)} value={d.copy[l].location} onChange={(v) => copy(l, { location: v })} />
                  <T label="Intro (hero)" {...lang(l)} area={3} value={d.copy[l].intro} onChange={(v) => copy(l, { intro: v })} />
                  <T label="Overview title" {...lang(l)} value={d.copy[l].overviewTitle} onChange={(v) => copy(l, { overviewTitle: v })} hint="Use * around words to emphasise them." />
                  <T label="Overview paragraphs" {...lang(l)} area={6} value={d.copy[l].overviewParagraphs.join("\n\n")} onChange={(v) => copy(l, { overviewParagraphs: v.split(/\n{2,}/) })} hint="Leave a blank line between paragraphs." />
                  <T label="Lifestyle title" {...lang(l)} value={d.copy[l].lifestyleTitle} onChange={(v) => copy(l, { lifestyleTitle: v })} />
                  <T label="Lifestyle text" {...lang(l)} area={4} value={d.copy[l].lifestyleBody} onChange={(v) => copy(l, { lifestyleBody: v })} />
                  <T label="Location note" {...lang(l)} area={3} value={d.copy[l].locationNote} onChange={(v) => copy(l, { locationNote: v })} />
                </div>
              ))}
            </Two>
          </div>
        </Card>

        <Card title="Key facts" description="Short label and value pairs shown in the hero.">
          <Rows items={d.facts} set={(facts) => patch({ facts })} blank={() => ({ icon: "type" as const, en: { label: "", value: "" }, ar: { label: "", value: "" } })} addLabel="Add fact"
            render={(f, up) => (
              <div className="space-y-3">
                <Select label="Icon" value={f.icon} options={FACT_ICONS} onChange={(icon) => up({ icon })} />
                <Two>
                  <T label="Label (EN)" value={f.en.label} onChange={(label) => up({ en: { ...f.en, label } })} />
                  <T label="Label (AR)" ar value={f.ar.label} onChange={(label) => up({ ar: { ...f.ar, label } })} />
                  <T label="Value (EN)" value={f.en.value} onChange={(value) => up({ en: { ...f.en, value } })} />
                  <T label="Value (AR)" ar value={f.ar.value} onChange={(value) => up({ ar: { ...f.ar, value } })} />
                </Two>
              </div>
            )} />
        </Card>

        <Card title="Amenities">
          <Rows items={d.amenities} set={(amenities) => patch({ amenities })} blank={() => ({ icon: "parks" as const, en: "", ar: "" })} addLabel="Add amenity"
            render={(a, up) => (
              <Two>
                <Select label="Icon" value={a.icon} options={AMENITY_ICONS} onChange={(icon) => up({ icon })} />
                <span />
                <T label="Label (EN)" value={a.en} onChange={(en) => up({ en })} />
                <T label="Label (AR)" ar value={a.ar} onChange={(ar) => up({ ar })} />
              </Two>
            )} />
        </Card>

        <Card title="Components" description="Parts of the project that have their own anchor on the page, such as a mall or clubhouse.">
          <Rows items={d.components} set={(components) => patch({ components })} blank={() => ({ href: "", en: { name: "", description: "" }, ar: { name: "", description: "" } })} addLabel="Add component"
            render={(c, up) => (
              <div className="space-y-3">
                <T label="Link (section id)" mono value={c.href} onChange={(href) => up({ href: slug(href) })} />
                <Two>
                  <T label="Name (EN)" value={c.en.name} onChange={(name) => up({ en: { ...c.en, name } })} />
                  <T label="Name (AR)" ar value={c.ar.name} onChange={(name) => up({ ar: { ...c.ar, name } })} />
                  <T label="Description (EN)" area={3} value={c.en.description} onChange={(description) => up({ en: { ...c.en, description } })} />
                  <T label="Description (AR)" ar area={3} value={c.ar.description} onChange={(description) => up({ ar: { ...c.ar, description } })} />
                </Two>
              </div>
            )} />
        </Card>

        <Card title="Apartment types" description="Each type gets its own card and a plan image slot below.">
          <Rows items={d.models} set={(models) => patch({ models })}
            blank={() => ({ id: `type-${d.models.length + 1}`, bedrooms: 2, en: { type: `Type ${d.models.length + 1}`, area: "", name: "", description: "", highlights: [] }, ar: { type: `نموذج ${d.models.length + 1}`, area: "", name: "", description: "", highlights: [] } })}
            addLabel="Add apartment type"
            render={(m, up) => (
              <div className="space-y-3">
                <Two>
                  <T label="ID" mono value={m.id} onChange={(id) => up({ id: slug(id) })} hint="Used in the page link, e.g. #apartments-type-1." />
                  <T label="Bedrooms" value={String(m.bedrooms)} onChange={(v) => up({ bedrooms: Number(v.replace(/\D/g, "")) || 0 })} />
                </Two>
                <Two>
                  {(["en", "ar"] as const).map((l) => (
                    <div key={l} className="space-y-3">
                      <T label="Type" {...lang(l)} value={m[l].type} onChange={(type) => up({ [l]: { ...m[l], type } })} />
                      <T label="Area" {...lang(l)} value={m[l].area} onChange={(area) => up({ [l]: { ...m[l], area } })} hint="e.g. 210 – 236 m²" />
                      <T label="Name" {...lang(l)} value={m[l].name} onChange={(name) => up({ [l]: { ...m[l], name } })} />
                      <T label="Description" {...lang(l)} area={3} value={m[l].description} onChange={(description) => up({ [l]: { ...m[l], description } })} />
                      <T label="Highlights" {...lang(l)} area={3} value={m[l].highlights.join("\n")} onChange={(v) => up({ [l]: { ...m[l], highlights: v.split("\n") } })} hint="One per line." />
                    </div>
                  ))}
                </Two>
              </div>
            )} />
        </Card>

        <Card title="Floors" description="Floor plans for a building or mall (basement, ground, first…). Each gets a plan image slot.">
          <Rows items={d.floors} set={(floors) => patch({ floors })} blank={() => ({ id: "", en: "", ar: "" })} addLabel="Add floor"
            render={(f, up) => (
              <Two>
                <T label="ID" mono value={f.id} onChange={(id) => up({ id: slug(id) })} />
                <span />
                <T label="Name (EN)" value={f.en} onChange={(en) => up({ en })} />
                <T label="Name (AR)" ar value={f.ar} onChange={(ar) => up({ ar })} />
              </Two>
            )} />
        </Card>

        <Card title="Galleries" description="Groups of renders and photos, such as residential, mall or clubhouse.">
          <Rows items={d.galleries} set={(galleries) => patch({ galleries })} blank={() => ({ id: "", en: "", ar: "" })} addLabel="Add gallery"
            render={(g, up) => (
              <Two>
                <T label="ID" mono value={g.id} onChange={(id) => up({ id: slug(id) })} />
                <span />
                <T label="Name (EN)" value={g.en} onChange={(en) => up({ en })} />
                <T label="Name (AR)" ar value={g.ar} onChange={(ar) => up({ ar })} />
              </Two>
            )} />
        </Card>

        <Card title="Films" description="Each film has a video and a poster slot below.">
          <Rows items={d.films} set={(films) => patch({ films })}
            blank={() => ({ id: "", seconds: 0, en: { eyebrow: "", title: "", body: "", label: "" }, ar: { eyebrow: "", title: "", body: "", label: "" } })} addLabel="Add film"
            render={(f, up) => (
              <div className="space-y-3">
                <Two>
                  <T label="ID" mono value={f.id} onChange={(id) => up({ id: slug(id) })} />
                  <T label="Length (seconds)" value={String(f.seconds)} onChange={(v) => up({ seconds: Number(v.replace(/\D/g, "")) || 0 })} />
                </Two>
                <Two>
                  {(["en", "ar"] as const).map((l) => (
                    <div key={l} className="space-y-3">
                      <T label="Eyebrow" {...lang(l)} value={f[l].eyebrow} onChange={(eyebrow) => up({ [l]: { ...f[l], eyebrow } })} />
                      <T label="Title" {...lang(l)} value={f[l].title} onChange={(title) => up({ [l]: { ...f[l], title } })} />
                      <T label="Text" {...lang(l)} area={3} value={f[l].body} onChange={(body) => up({ [l]: { ...f[l], body } })} />
                      <T label="Play button label" {...lang(l)} value={f[l].label} onChange={(label) => up({ [l]: { ...f[l], label } })} />
                    </div>
                  ))}
                </Two>
              </div>
            )} />
        </Card>

        <Card title="Page sections" description="The sections of the project page, in order. Each section is made of parts the website already knows how to display. Use film:<id> for a film.">
          <Rows items={d.sections} set={(sections) => patch({ sections })} blank={() => ({ id: "", en: "", ar: "", nav: true, parts: [] })} addLabel="Add section"
            render={(s, up) => (
              <div className="space-y-3">
                <Two>
                  <T label="ID (anchor)" mono value={s.id} onChange={(id) => up({ id: slug(id) })} />
                  <label className="flex items-center gap-2 self-end pb-3 text-small">
                    <input type="checkbox" checked={s.nav} onChange={(e) => up({ nav: e.target.checked })} />
                    Show in the in-page menu
                  </label>
                  <T label="Title (EN)" value={s.en} onChange={(en) => up({ en })} />
                  <T label="Title (AR)" ar value={s.ar} onChange={(ar) => up({ ar })} />
                </Two>
                <T label="Parts, one per line" mono area={4} value={s.parts.join("\n")} onChange={(v) => up({ parts: v.split("\n").map((p) => p.trim()).filter(Boolean) })} hint={`Available: ${PART_TYPES.join(", ")}`} />
              </div>
            )} />
        </Card>

        {canEdit && (
          <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-4 rounded-card border border-border bg-white/95 p-4 shadow-card backdrop-blur">
            <button type="button" onClick={save} disabled={pending} className={btn.primary}>
              <Save aria-hidden className="size-4" />
              {pending ? "Saving…" : "Save project structure"}
            </button>
            <span className="text-caption text-subtle">New apartment types, floors, galleries and films get their upload slots after you save.</span>
            {msg && <Notice tone={msg.ok ? "success" : "error"}>{msg.text}</Notice>}
          </div>
        )}
      </fieldset>
    </div>
  );
}
