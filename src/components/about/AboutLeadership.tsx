import type { Dictionary } from "@/content";
import { asset } from "@/content/news";
import { leadership } from "@/content/site";

/**
 * One row per person: large portrait beside role, name, biography and highlights.
 * Only supplied material is shown: a person appears once DAMA provides a portrait or a name.
 */
export function AboutLeadership({ dict }: { dict: Dictionary }) {
  const t = dict.about.leadership;
  const locale = dict.locale as "en" | "ar";
  const people = leadership.filter((l) => l.portrait || l.name);
  if (!people.length) return null;

  return (
    <section id="leadership" aria-label={people.map((p) => t.roles[p.role]).join(" & ")} className="scroll-mt-24 overflow-hidden bg-cream py-section sm:py-section-lg">
      <ul className="frame-wide space-y-20">
        {people.map((p) => (
          <li key={p.role} className="grid items-center gap-14 md:grid-cols-[5fr_6fr] lg:gap-24">
            {p.portrait && (
              <div data-reveal="left" className="relative mx-auto w-full max-w-[480px]">
                <div aria-hidden className="absolute inset-0 -translate-x-4 translate-y-4 rounded-2xl rounded-tr-[45%] bg-red-primary rtl:translate-x-4 sm:-translate-x-6 sm:translate-y-6 sm:rtl:translate-x-6" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(p.portrait)} alt={p.name || t.roles[p.role]} loading="lazy" className="relative aspect-[4/5] w-full rounded-2xl rounded-tr-[45%] object-cover shadow-xl" />
              </div>
            )}
            <div data-reveal="right">
              <p className="flex items-center gap-3 text-small font-bold uppercase tracking-[0.16em] text-red-primary rtl:tracking-normal">
                <span aria-hidden className="h-0.5 w-10 bg-red-primary" />
                {t.eyebrow}
              </p>
              <h2 className="mt-4 font-sans text-[clamp(2rem,3.2vw,2.618rem)] font-extrabold uppercase leading-tight text-ink">{p.name || t.roles[p.role]}</h2>
              {p.name && <p className="mt-2 text-small font-bold uppercase text-muted">{t.roles[p.role]}</p>}
              {p.bio && <p className="mt-6 max-w-[58ch] text-lg leading-golden text-muted">{p.bio[locale]}</p>}
              {p.highlights && (
                <ul className="mt-8 max-w-[58ch] divide-y divide-ink/10 border-y border-ink/10">
                  {p.highlights[locale].map((h) => (
                    <li key={h} className="flex items-center gap-4 py-4 text-body-sm font-semibold text-ink">
                      <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-red-primary/10 text-xs text-red-primary">✓</span>
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
