import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Dictionary, Locale } from "@/content";
import { footerGroups, href, leafLabel, type ProjectMenu } from "@/lib/routes";
import { officialContact, social, socialVerified } from "@/content/site";
import { Logo } from "./ui";
import { socialIcons } from "./socialIcons";
import { Accent, stagger } from "./motion/Lines";
import { res } from "@/content/assets";

export function Footer({ dict, locale, menu }: { dict: Dictionary; locale: Locale; menu: ProjectMenu }) {
  const t = dict.footer;
  // Helpful Links: company pages (minus the developments index, which sits under Our Developments) + contact.
  const helpful = [
    ...footerGroups.find((x) => x.id === "company")!.links.filter((l) => l.key !== "developments"),
    ...footerGroups.find((x) => x.id === "contact")!.links,
  ].map((l) => ({ id: l.key as string, href: href(l.key, locale), label: leafLabel(l, locale) }));
  const headCls = "text-small font-bold tracking-[0.12em] text-white uppercase rtl:tracking-normal";
  const year = new Date().getFullYear();
  const socials = socialVerified ? social.filter((s) => s.href) : [];
  const building = res(locale).screenPassage;

  const linkCls = "inline-flex min-h-7 items-center text-body-sm text-white/80 transition-colors hover:text-[#E0434C]";

  return (
    <footer className="relative isolate overflow-hidden bg-charcoal text-white">
      {/* Stone façade with a patterned screen, framed by a large arc on the trailing edge */}
      <div aria-hidden className="pointer-events-none absolute end-0 top-10 -z-10 hidden h-[78%] w-[19%] overflow-hidden rounded-ss-[100%] border-s border-t border-white/10 lg:block rtl:rounded-ss-none rtl:rounded-se-[100%] rtl:border-e rtl:border-s-0">
        <Image src={building.src} alt="" fill sizes="20vw" className="object-cover object-[60%_center] opacity-90 [mask-image:linear-gradient(to_top,transparent,black_35%)]" />
      </div>
      <div aria-hidden className="pointer-events-none absolute -end-[6%] -top-[30%] -z-10 hidden aspect-square w-[34vw] rounded-full border border-white/[0.06] lg:block" />

      <div className="mx-auto w-full max-w-[1600px] px-4 pb-6 pt-10 sm:px-8 lg:px-14 lg:pb-6 lg:pt-12">
        <Link href={href("home", locale)} aria-label={dict.a11y.home} className="inline-block">
          <Logo tone="light" />
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-10 lg:pe-[18%]">
          {/* Brand + socials */}
          <div data-reveal="up" style={stagger(0)}>
            <p className="font-display text-[clamp(1.25rem,1.7vw,1.5rem)] leading-[1.15] text-white">
              {t.titleLines.map((line) => (
                <span key={line} className="block">
                  <Accent text={line} />
                </span>
              ))}
            </p>

            {socials.length > 0 && (
              <ul className="mt-5 flex gap-3" aria-label={t.follow}>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="inline-flex size-9 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-200 hover:border-red-primary hover:bg-red-primary"
                    >
                      <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-current">
                        <path fillRule={s.label === "Instagram" ? "evenodd" : "nonzero"} d={socialIcons[s.label] || ""} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Helpful Links */}
          <nav data-reveal="up" style={stagger(1)} aria-label={t.quickLinks}>
            <h3 className={headCls}>{t.quickLinks}</h3>
            <ul className="mt-3 space-y-1">
              {helpful.map((l) => (
                <li key={l.id}>
                  <Link href={l.href} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Our Developments */}
          <nav data-reveal="up" style={stagger(2)} aria-label={t.ourProjects}>
            <h3 className={headCls}>{t.ourProjects}</h3>
            <ul className="mt-3 space-y-1">
              {menu.map((p) => (
                <li key={p.slug}>
                  <Link href={p.href} className={linkCls}>{p.name}</Link>
                </li>
              ))}
              {menu.flatMap((p) => p.branches.filter((b) => b.id === "mall")).map((b) => (
                <li key={b.href}>
                  <Link href={b.href} className={linkCls}>{b.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Address */}
          <div data-reveal="up" style={stagger(3)}>
            <h3 className={headCls}>{locale === "ar" ? "العنوان" : "Address"}</h3>
            <ul className="mt-3 space-y-2 text-body-sm text-white/80">
              {[
                { n: officialContact.hotline, l: locale === "ar" ? "الخط الساخن" : "Hotline" },
                { n: officialContact.phone, l: locale === "ar" ? "الهاتف" : "Mobile" },
              ].map((p) => (
                <li key={p.n} className="flex items-start gap-3">
                  <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-red-primary" strokeWidth={1.6} />
                  <span className="flex flex-col items-start leading-tight">
                    <span className="text-caption text-white/55">{p.l}</span>
                    <a href={`tel:${p.n}`} dir="ltr" className="mt-0.5 inline-block whitespace-nowrap hover:text-white">{p.n}</a>
                  </span>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-red-primary" strokeWidth={1.6} />
                <a href={`mailto:${officialContact.email}`} dir="ltr" className="hover:text-white">{officialContact.email}</a>
              </li>
              {officialContact.offices.map((o) => (
                <li key={o.id} className="flex items-start gap-3">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-red-primary" strokeWidth={1.6} />
                  <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">{o.label[locale]}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-4 text-body-sm text-white/70 sm:flex-row sm:items-center lg:mt-8">
          <p>© {year} {t.rights}</p>
          <p className="flex items-center gap-3 text-small font-bold tracking-[0.24em] text-white uppercase rtl:tracking-normal">
            <span aria-hidden className="h-0.5 w-5 bg-red-primary" />
            {t.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
