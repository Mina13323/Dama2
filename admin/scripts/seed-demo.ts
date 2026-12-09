/** Fills the demo database with sample bilingual content. Safe to re-run. */
import { PrismaClient, type ContentKind } from "@prisma/client";

const prisma = new PrismaClient();
type S = { kind: ContentKind; slug: string; status: "DRAFT" | "PUBLISHED"; titleEn: string; titleAr: string; summaryEn: string; summaryAr: string; bodyEn: string; bodyAr: string; category?: string; location?: string; jobType?: string; date?: Date };

const items: S[] = [
  { kind: "PROJECT", slug: "rawasin", status: "PUBLISHED", titleEn: "Rawasin", titleAr: "رواسين", category: "Mixed-use", location: "New Cairo",
    summaryEn: "A residential, commercial and mosque destination rooted in heritage.", summaryAr: "وجهة سكنية وتجارية ومسجد متجذرة في التراث.",
    bodyEn: "Rawasin brings together apartments, a retail mall and a mosque around landscaped courtyards.", bodyAr: "تجمع رواسين الشقق ومركزاً تجارياً ومسجداً حول أفنية مزروعة." },
  { kind: "PROJECT", slug: "rawasin-mall", status: "DRAFT", titleEn: "Rawasin Mall", titleAr: "مول رواسين", category: "Commercial", location: "New Cairo",
    summaryEn: "The retail heart of Rawasin.", summaryAr: "قلب رواسين التجاري.",
    bodyEn: "Day and night retail across several floors with open terraces.", bodyAr: "تجزئة نهاراً وليلاً على عدة طوابق مع شرفات مفتوحة." },
  { kind: "NEWS", slug: "rawasin-launch-event", status: "PUBLISHED", titleEn: "Rawasin launch event", titleAr: "حفل إطلاق رواسين", category: "Events", date: new Date("2026-11-20"),
    summaryEn: "DAMA presented Rawasin to partners and buyers.", summaryAr: "قدمت داما مشروع رواسين للشركاء والمشترين.",
    bodyEn: "The event showcased the master plan, apartment types and the Rawasin film.", bodyAr: "عرض الحدث المخطط العام وأنواع الشقق وفيلم رواسين." },
  { kind: "NEWS", slug: "new-website", status: "DRAFT", titleEn: "A new DAMA website", titleAr: "موقع داما الجديد", category: "Company", date: new Date("2026-12-05"),
    summaryEn: "A new bilingual home for DAMA's projects.", summaryAr: "منزل جديد ثنائي اللغة لمشاريع داما.",
    bodyEn: "The new site presents every project in English and Arabic.", bodyAr: "يعرض الموقع الجديد كل مشروع بالإنجليزية والعربية." },
  { kind: "CAREER", slug: "sales-manager", status: "PUBLISHED", titleEn: "Sales Manager", titleAr: "مدير مبيعات", category: "Sales", location: "New Cairo", jobType: "Full-time", date: new Date("2027-01-31"),
    summaryEn: "Lead the Rawasin sales team.", summaryAr: "قيادة فريق مبيعات رواسين.",
    bodyEn: "5+ years in real-estate sales. Strong negotiation and Arabic/English fluency.", bodyAr: "خبرة +5 سنوات في مبيعات العقارات وإجادة العربية والإنجليزية." },
  { kind: "CAREER", slug: "architect", status: "DRAFT", titleEn: "Architect", titleAr: "مهندس معماري", category: "Design", location: "Cairo", jobType: "Full-time",
    summaryEn: "Join the design team.", summaryAr: "انضم إلى فريق التصميم.",
    bodyEn: "Work on residential and commercial schemes from concept to delivery.", bodyAr: "العمل على مشاريع سكنية وتجارية من الفكرة حتى التسليم." },
];

async function main() {
  for (const it of items) {
    await prisma.contentItem.upsert({ where: { kind_slug: { kind: it.kind, slug: it.slug } }, update: {}, create: it });
  }
  console.log(`Seeded ${items.length} items.`);
}
main().finally(() => prisma.$disconnect());
