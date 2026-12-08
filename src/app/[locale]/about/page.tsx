import type { Metadata } from "next";
import { AboutLeadership } from "@/components/about/AboutLeadership";
import { Partners } from "@/components/about/Partners";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { VisionMission } from "@/components/about/VisionMission";
import { getDictionary, isLocale, locales, type Locale } from "@/content";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { about } = getDictionary(locale);
  return {
    title: about.meta.title,
    description: about.meta.description,
    alternates: { canonical: absoluteUrl(`/${locale}/about`), languages: languageAlternates("/about") },
    openGraph: { title: about.meta.title, description: about.meta.description, url: absoluteUrl(`/${locale}/about`) },
  };
}

export default async function AboutPage({ params }: { params: Params }) {
  const dict = getDictionary((await params).locale as Locale);
  return (
    <>
      <WhoWeAre dict={dict} />
      <VisionMission dict={dict} />
      <AboutLeadership dict={dict} />
      <Partners dict={dict} />
    </>
  );
}
