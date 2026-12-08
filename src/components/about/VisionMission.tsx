import type { Dictionary } from "@/content";
import { LogoMark } from "@/components/ui";

/** Mission and vision cards, closely grouped over a faint DAMA mark. */
export function VisionMission({ dict }: { dict: Dictionary }) {
  const t = dict.about.vision;
  return (
    <section id="vision-mission" aria-labelledby="vision-mission-title" className="relative isolate scroll-mt-24 overflow-hidden bg-canvas py-section sm:py-section-lg">
      <LogoMark className="pointer-events-none absolute end-[8%] top-1/2 -z-10 h-[85%] -translate-y-1/2 text-red-primary/[0.07]" />
      <div className="frame-wide">
        <h2 id="vision-mission-title" data-reveal="down" className="font-sans text-[clamp(2rem,3.2vw,2.618rem)] font-extrabold uppercase leading-tight text-ink">{t.eyebrow}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[t.mission, t.vision].map((panel, i) => (
            <article key={panel.label} data-reveal={i ? "right" : "left"} className="rounded-card border border-white bg-white/80 p-8 shadow-lift backdrop-blur-md sm:p-10">
              <h3 className="font-display text-title-lg text-red-primary">{panel.label}</h3>
              <p className="mt-4 text-body leading-[1.75] text-muted">{panel.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
