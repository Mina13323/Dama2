"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/content";
import { asset } from "@/content/news";

export const WALKTHROUGH_URL = "https://dama-developments.com/";
const plan = asset("/images/rawasin/gallery/residential/rawasin-34-masterplan-top-lg.webp");

/**
 * "Walk Through Rawasin": the master plan lies like a tabletop model that tilts towards
 * the pointer, in muted tones, with a round lens that brings it to life in colour.
 * Clicking anywhere opens the interactive master plan (it refuses to be framed, so it
 * opens in its own window over the site). Touch and reduced-motion visitors get the flat, full-colour plan.
 */
export function RawasinWalkthrough({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const stage = useRef<HTMLAnchorElement>(null);

  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = stage.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--x", `${x * 100}%`);
    el.style.setProperty("--y", `${y * 100}%`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
  };
  const leave = () => ["--x", "--y", "--rx", "--ry"].forEach((p) => stage.current?.style.removeProperty(p));

  return (
    <section aria-labelledby="walkthrough-title" className="relative h-[calc(100svh-68px)] min-h-[480px] overflow-hidden bg-charcoal text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-charcoal/90 to-transparent px-4 pb-16 pt-8 text-center">
        <h2 id="walkthrough-title" className="font-display text-[clamp(2rem,3.2vw,2.618rem)]">
          {ar ? "جولة داخل رواسين" : "Walk Through Rawasin"}
        </h2>
        <p className="mt-2 text-body text-white/80">{ar ? "حرّك المؤشر فوق المخطط، ثم اضغط للدخول." : "Move over the plan to bring it to life, then step inside."}</p>
      </div>
      <div className="size-full [perspective:1400px]">
          <a
            ref={stage}
            href={WALKTHROUGH_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ar ? "افتح المخطط العام التفاعلي" : "Open the interactive master plan"}
            onClick={(e) => {
              // Mouse visitors get the live app in a window centred over the site; others follow the link.
              if (e.metaKey || e.ctrlKey || e.shiftKey || !window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
              const w = Math.round(window.outerWidth * 0.85);
              const h = Math.round(window.outerHeight * 0.85);
              const left = Math.round(window.screenX + (window.outerWidth - w) / 2);
              const top = Math.round(window.screenY + (window.outerHeight - h) / 2);
              const win = window.open(WALKTHROUGH_URL, "rawasin-walkthrough", `popup,width=${w},height=${h},left=${left},top=${top}`);
              if (!win) return; // blocked: the link opens a tab as usual
              win.opener = null;
              e.preventDefault();
            }}
            onPointerMove={move}
            onPointerLeave={leave}
            style={{ transform: "scale(1.06) rotateX(calc(var(--rx, 0deg) * 0.4)) rotateY(calc(var(--ry, 0deg) * 0.4))" }}
            className="group relative block size-full overflow-hidden transition-transform duration-200 ease-out"
          >
            <Image src={plan} alt="" fill sizes="100vw" className="object-cover [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:brightness-50 [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:grayscale" />
            {/* The lens: the same plan in colour, clipped to a circle under the pointer. */}
            <span aria-hidden className="absolute inset-0 hidden [clip-path:circle(18%_at_var(--x,50%)_var(--y,50%))] group-hover:[clip-path:circle(24%_at_var(--x,50%)_var(--y,50%))] group-focus-visible:[clip-path:circle(100%)] [@media(hover:hover)_and_(prefers-reduced-motion:no-preference)]:block">
              <Image src={plan} alt="" fill sizes="100vw" className="scale-105 object-cover" />
            </span>
            <span className="absolute bottom-10 start-1/2 inline-flex min-h-12 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-red-primary px-7 text-small font-semibold shadow-red-lift rtl:translate-x-1/2">
              {ar ? "ادخل المخطط التفاعلي" : "Enter the master plan"}
              <ArrowUpRight aria-hidden className="size-4" />
            </span>
          </a>
      </div>
    </section>
  );
}
