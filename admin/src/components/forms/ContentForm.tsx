"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Save } from "lucide-react";
import { saveContent } from "@/actions/content";
import type { FormState } from "@/lib/forms";
import type { KindConfig } from "@/lib/content";
import { btn, Card, Field, inputCls, Notice } from "@/components/ui";

type Item = {
  id: string;
  slug: string;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  bodyEn: string;
  bodyAr: string;
  category: string | null;
  location: string | null;
  jobType: string | null;
  imageUrl: string | null;
  date: string;
};

export function ContentForm({ cfg, item }: { cfg: KindConfig; item?: Item }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveContent, {});
  const e = state.errors ?? {};
  const inp = (name: keyof Item, label: string, opts: { type?: string; hint?: string; ar?: boolean; area?: number; required?: boolean } = {}) => {
    const common = {
      id: name,
      name,
      defaultValue: (item?.[name] as string | null) ?? "",
      className: inputCls,
      dir: opts.ar ? ("rtl" as const) : undefined,
      "aria-invalid": !!e[name] || undefined,
    };
    return (
      <Field id={name} label={label} hint={opts.hint} error={e[name]}>
        {opts.area ? <textarea {...common} rows={opts.area} /> : <input {...common} type={opts.type ?? "text"} />}
      </Field>
    );
  };
  const listId = "category-options";

  return (
    <form action={action} className="space-y-6" noValidate>
      <input type="hidden" name="route" value={cfg.route} />
      {item && <input type="hidden" name="id" value={item.id} />}
      {state.message && !state.ok && <Notice tone="error">{state.message}</Notice>}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="English">
          <div className="space-y-5">
            {inp("titleEn", "Title")}
            {inp("summaryEn", "Short summary", { area: 3 })}
            {inp("bodyEn", "Full text", { area: 10 })}
          </div>
        </Card>
        <Card title="العربية · Arabic">
          <div className="space-y-5">
            {inp("titleAr", "Title", { ar: true })}
            {inp("summaryAr", "Short summary", { ar: true, area: 3 })}
            {inp("bodyAr", "Full text", { ar: true, area: 10 })}
          </div>
        </Card>
      </div>

      <Card title="Details">
        <div className="grid gap-5 sm:grid-cols-2">
          {inp("slug", "Web address", { hint: "Lower-case words, e.g. rawasin-residential. Leave empty to create it from the English title." })}
          <Field id="category" label={cfg.categoryLabel} error={e.category}>
            <input id="category" name="category" list={listId} defaultValue={item?.category ?? ""} className={inputCls} />
            <datalist id={listId}>{cfg.categoryOptions?.map((o) => <option key={o} value={o} />)}</datalist>
          </Field>
          {cfg.showLocation && inp("location", "Location")}
          {cfg.showJobType && inp("jobType", "Employment type", { hint: "Full-time, Part-time, Contract…" })}
          {cfg.dateLabel && inp("date", cfg.dateLabel, { type: "date" })}
          {cfg.showImage && inp("imageUrl", "Image address", { hint: "Path or link to the cover image." })}
        </div>
      </Card>

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={pending} className={btn.primary}>
          <Save aria-hidden className="size-4" />
          {pending ? "Saving…" : "Save"}
        </button>
        <Link href={`/${cfg.route}`} className={btn.secondary}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
