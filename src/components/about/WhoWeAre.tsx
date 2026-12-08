import type { Dictionary } from "@/content";
import { images } from "@/content/site";
import { MarkImage } from "@/components/ui";

/** Opens the About page: its single H1, the company description and a photograph cut to the DAMA mark. */
export function WhoWeAre({ dict }: { dict: Dictionary }) {
  const t = dict.about.who;
  return (
    <section id="who-we-are" aria-labelledby="who-title" className="scroll-mt-24 bg-cream pb-section pt-32 sm:pt-40">
      <div className="frame-wide grid gap-12 lg:grid-cols-2 lg:items-center">
        <div data-reveal="left">
          <h1 id="who-title" className="font-sans text-[clamp(2rem,3.2vw,2.618rem)] font-extrabold uppercase leading-tight text-ink">{t.eyebrow}</h1>
          <p className="mt-7 max-w-xl text-body leading-[1.8] text-muted">{t.body}</p>
        </div>
        <div data-reveal="right">
          <MarkImage id="who-mark" src={images.about.who} alt={t.imageAlt} className="mx-auto w-full max-w-[440px]" />
        </div>
      </div>
    </section>
  );
}
