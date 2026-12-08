import type { Metadata } from "next";
import Image from "next/image";
import { rawasinProject } from "@/content/projects/rawasin/project";
import { absoluteUrl, languageAlternates } from "@/lib/seo";
import { Lines } from "@/components/motion/Lines";
import { NewsBrowser } from "@/components/news/NewsBrowser";
import { getDictionary, locales, type Locale } from "@/content";
import { getNewsArticles } from "@/content/news";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return {
    title: dict.newsPage.meta.title,
    description: dict.newsPage.meta.description,
    alternates: { canonical: absoluteUrl(`/${locale}/news`), languages: languageAlternates(`/news`) },
    openGraph: {
      title: dict.newsPage.meta.title,
      description: dict.newsPage.meta.description,
      type: "website",
    },
  };
}

export default async function NewsPage({ params }: { params: Params }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const articles = getNewsArticles();
  const t = dict.newsPage;

  return (
    <div className="min-h-screen bg-canvas">
      {/* Hero */}
      <section aria-labelledby="news-hero-title" className="relative isolate overflow-hidden bg-canvas pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44">
        <div className="frame-wide">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="max-w-2xl">
            <div className="enter-up flex items-center gap-3">
              <span className="h-[2px] w-5 rounded-full bg-red-primary" aria-hidden />
              <p className="text-small font-bold tracking-[0.16em] text-red-primary uppercase rtl:tracking-normal">
                {t.hero.eyebrow}
              </p>
            </div>
            <Lines
              as="h1"
              id="news-hero-title"
              mode="enter"
              lines={t.hero.titleLines}
              className="mt-6 font-serif text-[clamp(2rem,3.2vw,2.618rem)] font-normal leading-[1.08] tracking-tight text-ink"
            />
            <p className="enter-up mt-6 max-w-xl text-body font-normal leading-golden text-ink-soft sm:text-lg" style={{ animationDelay: "500ms" }}>
              {t.hero.body}
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-card shadow-lift">
            <Image src={rawasinProject.images.overview} alt="" fill priority sizes="(min-width:1024px) 46vw, 100vw" className="object-cover" />
          </div>
          </div>
        </div>
      </section>

      {/* Stories Browser */}
      <div className="bg-canvas">
        <NewsBrowser articles={articles} locale={locale} labels={t} />
      </div>
    </div>
  );
}
