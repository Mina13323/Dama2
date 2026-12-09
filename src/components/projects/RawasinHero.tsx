"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Pause, Play } from "lucide-react";
import type { Locale } from "@/content";
import { rawasinProject } from "@/content/projects/rawasin/project";
import { rawasinVideos } from "@/content/projects/rawasin/media";

/**
 * Full-width film hero for the Rawasin page: muted loop with a poster and a
 * play/pause control. Visitors who prefer reduced motion get the poster until
 * they press play. The compact figures below are the page's only key-figure row.
 */
export function RawasinHero({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.current?.play().catch(() => {});
  }, []);

  // Scroll animation: --p runs 0 to 1 as the film leaves the screen.
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = frame.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, window.scrollY / el.offsetHeight))));
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const figures = ar
    ? [["7.5 فدان", "مساحة المجتمع"], ["6", "مبانٍ سكنية"], ["196", "وحدة سكنية"], ["5", "نماذج شقق"], ["6,280 م²", "أرض المول"], ["5", "مستويات المول"]]
    : [["7.5 feddans", "Community area"], ["6", "Residential buildings"], ["196", "Homes"], ["5", "Apartment layouts"], ["6,280 m²", "Mall land area"], ["5", "Mall levels"]];

  return (
    <section aria-labelledby="rawasin-title">
      <div
        ref={frame}
        style={{ clipPath: "inset(0 calc(var(--p, 0) * 6%) round calc(var(--p, 0) * 48px))" }}
        className="relative isolate mt-[68px] flex h-[calc(100svh-68px)] min-h-[520px] items-end overflow-hidden bg-charcoal">
        <video
          ref={video}
          style={{ transform: "translateY(calc(var(--p, 0) * 18%)) scale(calc(1 + var(--p, 0) * 0.15))" }}
          className="absolute inset-0 -z-20 size-full object-cover"
          src={rawasinVideos.residential.src}
          poster={rawasinVideos.residential.poster}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-transparent" />
        <div
          className="frame-wide w-full pb-12 pt-40"
          style={{ transform: "translateY(calc(var(--p, 0) * -80px))", opacity: "calc(1 - var(--p, 0) * 1.4)" }}
        >
          <p className="text-small font-semibold tracking-[0.16em] text-white/85 uppercase rtl:tracking-normal">{rawasinProject.copy[locale].location}</p>
          <h1 id="rawasin-title" className="mt-4 font-display text-[clamp(2.618rem,6vw,4.236rem)] leading-none text-white">
            {rawasinProject.name}
          </h1>
          <p className="mt-4 max-w-xl font-display text-lead text-white/90">{rawasinProject.copy[locale].summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#walkthrough"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-red-primary px-6 text-small font-semibold text-white hover:bg-red-dark"
          >
            {ar ? "جولة داخل رواسين" : "Walk Through Rawasin"}
            <ArrowDown aria-hidden className="size-4" />
          </a>
          <button
            type="button"
            onClick={toggle}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-6 text-small font-semibold text-ink hover:text-red-primary"
          >
            {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
            {playing ? (ar ? "إيقاف الفيديو" : "Pause video") : ar ? "تشغيل الفيديو" : "Play video"}
          </button>
          </div>
        </div>
      </div>
      <dl className="frame-wide grid grid-cols-2 gap-6 py-10 sm:grid-cols-3 lg:grid-cols-6">
        {figures.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="mt-1 text-small text-muted">{label}</dt>
            <dd className="font-display text-2xl text-red-primary">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
