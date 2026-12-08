import Image from "next/image";
import type { Dictionary, Locale } from "@/content";
import { partnerLogoAt } from "@/content/assets";
import { rawasinMall } from "@/content/projects/rawasin/mall";

/**
 * Partner logos in one row; each reveals its project role on hover, keyboard focus or tap
 * (the role is always in the accessible text). Roles are project-specific. Dar Arafa
 * Architecture has no logo file, so its name is set as type rather than an invented mark.
 */
export function Partners({ dict }: { dict: Dictionary }) {
  const t = dict.about.partners;
  const locale = dict.locale as Locale;
  const entries = rawasinMall[locale].partners.entries;
  /** Shorter role wording requested by DAMA. */
  const shortRoles: Record<string, string> = { WE: locale === "ar" ? "شريك التكنولوجيا الذكية" : "Smart Technology Partner" };

  return (
    <section id="partners" aria-labelledby="partners-title" className="scroll-mt-24 bg-canvas py-section sm:py-section-lg">
      <div className="frame-wide">
        <h2 id="partners-title" data-reveal="down" className="font-sans text-[clamp(2rem,3.2vw,2.618rem)] font-extrabold uppercase leading-tight text-ink">{t.eyebrow}</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {entries.map((entry, i) => {
            const en = rawasinMall.en.partners.entries[i]?.name;
            const logo = partnerLogoAt(en);
            return (
              <li key={entry.name} tabIndex={0} data-reveal="up" style={{ "--d": i } as React.CSSProperties} className="group flex min-h-44 flex-col items-center justify-center rounded-card border border-white bg-white p-6 text-center shadow-card">
                <div className="flex h-20 items-center justify-center">
                  {logo ? (
                    <Image src={logo.src} alt={entry.name} width={logo.w} height={logo.h} loading="lazy" className="max-h-16 w-auto max-w-[180px] object-contain mix-blend-multiply" />
                  ) : (
                    <p className="font-display text-xl text-ink">{entry.name}</p>
                  )}
                </div>
                <p className="mt-3 text-body-sm text-red-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100">{(en && shortRoles[en]) || entry.role}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
