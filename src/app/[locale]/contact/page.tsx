import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Lines, stagger } from "@/components/motion/Lines";
import { SectionIntro } from "@/components/ui";
import { getDictionary, isLocale, locales, type Locale } from "@/content";
import { officialContact } from "@/content/site";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.contactPage.meta.title,
    description: dict.contactPage.meta.description,
    alternates: { canonical: absoluteUrl(`/${locale}/contact`), languages: languageAlternates("/contact") },
    openGraph: {
      title: dict.contactPage.meta.title,
      description: dict.contactPage.meta.description,
      type: "website",
    },
  };
}

export default async function ContactPage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const t = dict.contactPage;
  const ar = locale === "ar";

  return (
    <div className="min-h-screen bg-canvas">
      {/* Hero */}
      <section aria-labelledby="contact-hero-title" className="relative isolate overflow-hidden bg-cream pb-16 pt-32 sm:pb-24 sm:pt-40 lg:pb-28 lg:pt-44">
        <div aria-hidden className="pointer-events-none absolute -top-40 start-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-b from-sand/70 via-canvas/60 to-transparent blur-3xl rtl:translate-x-1/2" />
        <div aria-hidden className="pointer-events-none absolute -bottom-10 end-10 -z-10 hidden h-72 w-52 rounded-t-full rounded-bl-[140px] bg-gradient-to-b from-red-primary to-red-dark opacity-90 shadow-lg lg:block" />

        <div className="frame-wide">
          <div className="max-w-2xl">
            <div className="enter-up flex items-center gap-3">
              <span className="h-[2px] w-5 rounded-full bg-red-primary" aria-hidden />
              <p className="text-small font-bold tracking-[0.16em] text-red-primary uppercase rtl:tracking-normal">
                {t.hero.eyebrow}
              </p>
            </div>
            <Lines
              as="h1"
              id="contact-hero-title"
              mode="enter"
              lines={t.hero.titleLines}
              className="mt-6 font-serif text-[clamp(2rem,3.2vw,2.618rem)] font-normal leading-[1.08] tracking-tight text-ink"
            />
            <p className="enter-up mt-6 max-w-xl text-body font-normal leading-golden text-ink-soft sm:text-lg" style={{ animationDelay: "500ms" }}>
              {t.hero.body}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid: Contact channels + enquiry form */}
      <section className="frame-wide pb-24 sm:pb-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-13 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            {officialContact.offices.map((office) => (
              <ContactCard key={office.id} icon={MapPin} title={office.label[locale]}>
                <a href={office.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-red-primary px-6 text-small font-semibold text-white hover:bg-red-dark">
                  {ar ? "افتح الخريطة" : "Open Map"}
                  <ArrowRight aria-hidden className="flip-rtl size-3.5" />
                </a>
              </ContactCard>
            ))}
            <ContactCard icon={Phone} title={ar ? "الهاتف" : "Phone"}>
              <ul className="mt-2 space-y-1.5 text-body-sm">
                {[officialContact.hotline, officialContact.phone].map((n) => (
                  <li key={n}><a href={`tel:${n}`} dir="ltr" className="font-medium text-ink hover:text-red-primary">{n}</a></li>
                ))}
              </ul>
            </ContactCard>
            <ContactCard icon={Mail} title={ar ? "البريد الإلكتروني" : "Email"}>
              <a href={`mailto:${officialContact.email}`} dir="ltr" className="mt-2 inline-block text-body-sm font-medium text-ink hover:text-red-primary">{officialContact.email}</a>
            </ContactCard>

            <div className="rounded-card border border-border bg-cream p-6">
              <p className="text-caption font-bold tracking-wider text-red-primary uppercase rtl:tracking-normal">
                {ar ? "معلومات المشروعات" : "Project information"}
              </p>
              <p className="mt-2 text-small leading-golden text-muted">
                {ar
                  ? "للاستفسار عن الوحدات التجارية أو الطبية في مول رواسين، اختر نوع الاستفسار المناسب في النموذج."
                  : "For Rawasin Mall retail or medical units, select the relevant enquiry type in the form."}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div id="enquiry-form" data-reveal="up" style={stagger(2)} className="scroll-mt-32 rounded-card border border-white bg-white/85 backdrop-blur-md p-7 shadow-xl sm:p-10 lg:col-span-8 shadow-card">
            <SectionIntro eyebrow={t.form.eyebrow} lines={t.form.titleLines} body={t.form.body} />
            <div className="mt-8">
              <ContactForm locale={locale} labels={t.form} />
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="hq-map-title" className="frame-wide pb-24">
        <h2 id="hq-map-title" className="font-sans text-[clamp(2rem,3.2vw,2.618rem)] font-extrabold text-ink">
          {officialContact.offices[1].label[locale]}
        </h2>
        <iframe
          title={officialContact.offices[1].label[locale]}
          src={`https://www.google.com/maps?q=26.571720,31.695320&z=16&hl=${locale}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-6 h-[420px] w-full rounded-card border-0 shadow-card"
        />
      </section>
    </div>
  );
}

function ContactCard({ icon: Icon, title, children }: { icon: typeof MapPin; title: string; children: ReactNode }) {
  return (
    <div data-reveal="card" className="group rounded-card border border-white bg-white/85 backdrop-blur-md p-7 shadow-card transition-all hover:border-red-primary/40 hover:shadow-lg">
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-red-primary/35 bg-red-soft text-red-primary transition-transform group-hover:scale-105">
          <Icon aria-hidden strokeWidth={1.8} className="size-5" />
        </span>
        <div>
          <h2 className="font-serif text-lead font-normal text-ink">{title}</h2>
          {children}
        </div>
      </div>
    </div>
  );
}
