import Image from "next/image";
import { BrickWall, Leaf, Sunrise, SunMedium } from "lucide-react";
import type { Dictionary, Locale } from "@/content";
import { images } from "@/content/site";
import { stagger } from "../motion/Lines";

const featureIcons = [SunMedium, Sunrise, BrickWall, Leaf];

export function Values({ dict }: { dict: Dictionary; locale?: Locale }) {
  const t = dict.values;
  const stackedItems = t.stackedItems || ["PEOPLE", "PLACES", "COMMUNITIES", "OPPORTUNITY"];

  return (
    <section id="sustainability" aria-labelledby="commitment-title" className="relative isolate overflow-hidden bg-canvas py-12 sm:py-16 lg:py-20">
      <div className="frame-wide">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: monochrome tree bleeding off the page edge, red sun behind */}
          <div data-reveal="card" className="relative isolate order-2 h-72 sm:h-80 lg:order-none lg:col-span-4 lg:-ms-[max(48px,calc((100vw-1240px)/2+48px))] lg:h-[380px]">
            <div
              aria-hidden
              className="absolute end-[8%] top-[6%] -z-10 aspect-square w-[58%] max-w-[260px] rounded-full bg-red-primary"
            />
            <div className="relative h-full w-[88%] overflow-hidden rounded-ee-[140px] [mask-image:linear-gradient(to_left,transparent,black_35%)] rtl:[mask-image:linear-gradient(to_right,transparent,black_35%)]">
              <Image
                src={images.values[0] || images.lifestyle}
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center mix-blend-multiply grayscale contrast-125"
              />
            </div>
          </div>

          {/* Center Column: Eyebrow, Headline, Description */}
          <div data-reveal="fade" style={stagger(1)} className="order-1 text-center lg:order-none lg:col-span-5">
            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-4 bg-red-primary" aria-hidden />
              <p className="text-caption font-bold tracking-[0.24em] text-muted uppercase rtl:tracking-normal">
                {t.eyebrow}
              </p>
            </div>

            <h2
              id="commitment-title"
              className="mt-5 font-display text-[clamp(1.825rem,2.6vw,2.322rem)] font-normal leading-[1.12] tracking-tight text-ink"
            >
              <span className="block">{t.titleLines[0]}</span>
              <span className="mt-1 block italic text-red-primary">
                {t.titleLines[1]?.replace(/\*/g, "")}
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-md text-body-sm font-normal leading-golden text-muted">
              {t.body}
            </p>
          </div>

          {/* Right Column: stacked pillars in a stone capsule */}
          <div data-reveal="fade" style={stagger(2)} className="lg:col-span-3">
            <ul className="mx-auto flex max-w-[340px] flex-col gap-3 lg:ms-auto lg:me-0">
              {stackedItems.map((item, i) => {
                const Icon = featureIcons[i % featureIcons.length];
                return (
                  <li
                    key={item}
                    className="group flex items-center gap-4 rounded-2xl border border-ink/5 bg-[#EDEBE5] px-4 py-3.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-card"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-red-primary transition-colors group-hover:bg-red-primary group-hover:text-white">
                      <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                    </span>
                    <span className="text-small font-semibold leading-snug tracking-[0.04em] text-ink">{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
