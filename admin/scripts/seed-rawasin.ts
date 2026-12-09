/**
 * Imports Rawasin's real structure and files into the demo CMS so the client sees a
 * complete project. Images stay where they are (the website's /public); they are
 * registered as "site files" and served to the admin under /media/s/. Safe to re-run.
 */
import { PrismaClient } from "@prisma/client";
import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import type { ProjectDoc } from "../src/lib/project-doc";

const prisma = new PrismaClient();
const PUB = path.join(process.cwd(), "..", "public");
const MIME: Record<string, string> = { ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".mp4": "video/mp4" };

const models = [
  { id: "type-1", n: 3, en: "210 – 236 m²", ar: "٢١٠ إلى ٢٣٦ م²" },
  { id: "type-2", n: 3, en: "176 – 198 m²", ar: "١٧٦ إلى ١٩٨ م²" },
  { id: "type-3", n: 3, en: "180 – 209 m²", ar: "١٨٠ إلى ٢٠٩ م²" },
  { id: "type-4", n: 2, en: "136 – 152 m²", ar: "١٣٦ إلى ١٥٢ م²" },
  { id: "type-5", n: 2, en: "127.5 – 156 m²", ar: "١٢٧٫٥ إلى ١٥٦ م²" },
];

const doc: ProjectDoc = {
  categories: ["mixed-use", "residential", "commercial"],
  featured: true,
  mapUrl: "https://maps.app.goo.gl/XCHkWUUo8zKWQ45q9?g_st=aw",
  nav: { en: "Rawasin", ar: "رواسين" },
  hubTagline: { en: "Solid by Name, Timeless by Nature", ar: "ثابت زي اسمه، وأصيل زي روحه" },
  copy: {
    en: {
      location: "New Sohag, Upper Egypt",
      summary: "An integrated 7.5-feddan community in New Sohag featuring Hashemi stone architecture, green courtyards, 196 homes, and Rawasin Mall.",
      intro: "Rawasin introduces a refined living standard in Upper Egypt, uniting authentic Egyptian architecture with contemporary smart living.",
      overviewTitle: "Solid by Name, *Timeless by Nature*",
      overviewParagraphs: [
        "Spanning 7.5 feddans in southern New Sohag, Rawasin brings together 6 residential buildings with 196 thoughtfully planned homes, Rawasin Mall, a serene mosque, and an exclusive clubhouse.",
        "Designed under the architectural direction of Dar Arafa Architecture (led by architect Walid Arafa), the community is crafted in natural Hashemi stone with planted courtyards that capture light and shadow.",
      ],
      lifestyleTitle: "Everyday Life, *Rooted in Community*",
      lifestyleBody: "Life in Rawasin revolves around peaceful central courtyards, green rooftops, a multi-level clubhouse with a rooftop padel court, and smart infrastructure with fibre connectivity by WE.",
      locationNote: "Strategically positioned along the New Airport Axis in southern New Sohag, offering rapid direct connectivity to Sohag International Airport, the Banking District, and Al Ahly Club.",
    },
    ar: {
      location: "سوهاج الجديدة، صعيد مصر",
      summary: "مجتمع سكني متكامل على مساحة 7.5 فدان في سوهاج الجديدة، يتميز بعمارة الحجر الهاشمي، والأفنية الخضراء، و196 منزلاً، ومول رواسين.",
      intro: "يقدم رواسين معيارًا عمرانيًا راقيًا في صعيد مصر، يجمع بين الهوية المعمارية المصرية الأصيلة والبنية التحتية الذكية المعاصرة.",
      overviewTitle: "ثابت زي اسمه، *وأصيل زي روحه*",
      overviewParagraphs: [
        "على مساحة 7.5 فدان في التوسعات الجنوبية بسوهاج الجديدة، يتشكل رواسين كمجتمع سكني متكامل يضم 6 مبانٍ سكنية تحتوي على 196 وحدة، ومول رواسين، ومسجدًا هادئًا، وناديًا اجتماعيًا مميزًا.",
        "برؤية معمارية متميزة تحت إشراف دار عرفة للعمارة بقيادة المهندس العالمي وليد عرفة، تتشكل الواجهات من الحجر الهاشمي والأفنية الخضراء التي توفر بيئة سكنية حية ومستدامة.",
      ],
      lifestyleTitle: "حياة يومية *تجمع بين الأصالة والعصر*",
      lifestyleBody: "تمتد الحياة في رواسين عبر الأفنية المشتركة والأسطح الخضراء والنادي الاجتماعي متعدد الأدوار مع ملعب بادل على السطح، وبنية ذكية بشبكة ألياف ضوئية من WE.",
      locationNote: "موقع استراتيجي على محور المطار الجديد بالتوسع الجنوبي لسوهاج الجديدة، مع وصول مباشر وسريع لمطار سوهاج ومجمع البنوك والنادي الأهلي.",
    },
  },
  facts: [
    { icon: "location", en: { label: "Location", value: "New Sohag, Upper Egypt" }, ar: { label: "الموقع", value: "سوهاج الجديدة، صعيد مصر" } },
    { icon: "green", en: { label: "Total Area", value: "7.5 Feddans" }, ar: { label: "المساحة الإجمالية", value: "٧٫٥ فدان" } },
    { icon: "units", en: { label: "Buildings & Units", value: "6 Buildings · 196 Homes" }, ar: { label: "المباني والوحدات", value: "٦ مبانٍ · ١٩٦ وحدة سكنية" } },
    { icon: "type", en: { label: "Destination", value: "Rawasin Compound & Mall" }, ar: { label: "الوجهة", value: "كمبوند ومول رواسين" } },
    { icon: "style", en: { label: "Architecture", value: "Hashemi Stone (Dar Arafa)" }, ar: { label: "الطراز المعماري", value: "حجر هاشمي (دار عرفة)" } },
  ],
  amenities: [
    { icon: "clubhouse", en: "Clubhouse & Rooftop Padel", ar: "النادي الاجتماعي وملعب البادل" },
    { icon: "community", en: "Rawasin Mosque", ar: "مسجد رواسين" },
    { icon: "parks", en: "Courtyards & Green Rooftops", ar: "الأفنية والأسطح الخضراء" },
    { icon: "paths", en: "FTTH Triple Play by WE", ar: "بنية اتصالات ذكية فايبر WE" },
    { icon: "sports", en: "Commercial & Healthcare Strip", ar: "وجهة تجارية وطبية متكاملة" },
  ],
  components: [
    {
      href: "mall",
      en: { name: "Rawasin Mall", description: "Mixed-use destination across five levels: hypermarket and parking, retail, dining, a food court and kids area, 22 clinic units, medical laboratories, and fitness and personal care." },
      ar: { name: "مول رواسين", description: "وجهة متعددة الاستخدامات على خمسة مستويات: هايبر ماركت ومواقف، محال تجارية، مطاعم، منطقة طعام ومنطقة أطفال، 22 عيادة، معامل طبية، ولياقة وعناية." },
    },
  ],
  models: models.map((m, i) => ({
    id: m.id,
    bedrooms: m.n,
    en: { type: `Type ${i + 1}`, area: m.en, name: `${m.n === 3 ? "Three" : "Two"}-Bedroom Apartment`, description: `A ${m.n}-bedroom apartment of ${m.en}. The layout balances everyday movement, shared living and privacy.`, highlights: [`${m.n} bedrooms`, `${m.en} area range`, "Floor plan published on this page"] },
    ar: { type: `نموذج ${i + 1}`, area: m.ar, name: m.n === 3 ? "شقة ثلاث غرف نوم" : "شقة غرفتا نوم", description: `شقة ${m.n === 3 ? "من ثلاث غرف نوم" : "من غرفتي نوم"} بمساحة ${m.ar}.`, highlights: [m.n === 3 ? "ثلاث غرف نوم" : "غرفتا نوم", `نطاق المساحة ${m.ar}`, "مخطط الشقة منشور في هذه الصفحة"] },
  })),
  floors: [
    { id: "basement", en: "Basement", ar: "البدروم" },
    { id: "ground", en: "Ground", ar: "الأرضي" },
    { id: "first", en: "First", ar: "الأول" },
    { id: "second", en: "Second", ar: "الثاني" },
    { id: "third", en: "Third", ar: "الثالث" },
  ],
  galleries: [
    { id: "residential", en: "Residential renders", ar: "تصاميم المساكن" },
    { id: "mall", en: "Mall renders", ar: "تصاميم المول" },
    { id: "clubhouse", en: "Clubhouse", ar: "النادي الاجتماعي" },
    { id: "brochure", en: "Brochure images", ar: "صور الكتيب" },
  ],
  films: [
    { id: "residential", seconds: 157, en: { eyebrow: "Film", title: "Walk Through *Rawasin*", body: "From the gate, through the planted paths and courtyards, to the underground parking and the stone façades.", label: "Rawasin residential film" }, ar: { eyebrow: "فيلم", title: "جولة داخل *رواسين*", body: "", label: "فيلم رواسين السكني" } },
    { id: "mosque", seconds: 187, en: { eyebrow: "Film", title: "Rawasin *Mosque*", body: "The minaret, the calligraphy panel and the prayer hall, seen in changing light.", label: "Rawasin Mosque film" }, ar: { eyebrow: "فيلم", title: "مسجد *رواسين*", body: "", label: "فيلم مسجد رواسين" } },
    { id: "mall", seconds: 176, en: { eyebrow: "Film", title: "Rawasin *Mall*", body: "", label: "Rawasin Mall film" }, ar: { eyebrow: "فيلم", title: "مول *رواسين*", body: "", label: "فيلم مول رواسين" } },
  ],
  sections: [
    ["overview", "Overview", "نظرة عامة", ["hero", "custom:rawasin.hero", "blocks:positioning"]],
    ["walkthrough", "Walk Through Rawasin", "جولة داخل رواسين", ["film:residential"]],
    ["architecture", "Architecture", "العمارة", ["blocks:identity", "blocks:between"]],
    ["apartments", "Homes & apartment plans", "الوحدات ومخططات الشقق", ["apartmentShowcase", "blocks:finishing"]],
    ["amenities", "Community & amenities", "المجتمع والمرافق", ["lifestyle", "custom:rawasin.clubhouse", "film:mosque", "blocks:access"]],
    ["smart", "Smart living & sustainability", "الحياة الذكية والاستدامة", ["custom:rawasin.smart"]],
    ["mall", "Rawasin Mall", "رواسين مول", ["blocks:intro", "blocks:levels"]],
    ["floors", "Floor plans", "مخططات الأدوار", ["custom:rawasin.mall.floors", "tabs:floors"]],
    ["units", "Unit types", "أنواع الوحدات", ["tabs:retail,medical"]],
    ["mall-services", "Mall services", "خدمات المول", ["blocks:medical", "blocks:leisure", "blocks:services"]],
    ["location", "Location", "الموقع", ["location"]],
    ["partners", "Partners", "الشركاء", ["custom:rawasin.partners"]],
    ["enquire", "Enquire", "استفسر", ["inquiry"]],
  ].map(([id, en, ar, parts]) => ({ id: id as string, en: en as string, ar: ar as string, nav: true, parts: parts as string[] })),
};

const list = (dir: string, re: RegExp) => readdirSync(path.join(PUB, dir)).filter((f) => re.test(f)).sort();

async function main() {
  const project = await prisma.contentItem.findFirst({ where: { kind: "PROJECT", slug: "rawasin" } });
  if (!project) throw new Error("Run seed-demo first.");
  await prisma.projectDoc.upsert({ where: { projectId: project.id }, update: { data: JSON.stringify(doc) }, create: { projectId: project.id, data: JSON.stringify(doc) } });
  await prisma.projectAsset.deleteMany({ where: { projectId: project.id } });

  const rows: { slot: string; rel: string }[] = [];
  const add = (slot: string, rel: string) => rows.push({ slot, rel });
  const R = "images/rawasin";
  add("cover", `${R}/gallery/residential/rawasin-01-gate-street-md.webp`);
  add("hubHero", `${R}/gallery/residential/rawasin-30-aerial-02-lg.webp`);
  add("overview", `${R}/gallery/residential/rawasin-20-facade-jacaranda-md.webp`);
  for (const f of ["gallery/residential/rawasin-14-facade-courtyard-trees-md.webp", "brochure/courtyard-garden.webp", "brochure/rooftop-terrace.webp"]) add("lifestyle", `${R}/${f}`);
  add("masterPlan", `${R}/gallery/residential/rawasin-34-masterplan-top-lg.webp`);
  for (const f of list(`${R}/gallery/residential`, /-lg\.webp$/)) add("gallery:residential", `${R}/gallery/residential/${f}`);
  for (const f of list(`${R}/gallery/mall`, /-lg\.webp$/)) add("gallery:mall", `${R}/gallery/mall/${f}`);
  for (const f of list(`${R}/clubhouse`, /\.webp$/)) add("gallery:clubhouse", `${R}/clubhouse/${f}`);
  for (const f of list(`${R}/brochure`, /\.webp$/)) add("gallery:brochure", `${R}/brochure/${f}`);
  for (const m of models) add(`apartment:${m.id}`, `${R}/apartments/${m.id}.webp`);
  for (const f of doc.floors) add(`floor:${f.id}`, `${R}/plans/${f.id}.jpg`);
  for (const f of ["residential", "mosque", "mall"]) {
    add(`film:${f}`, `video/rawasin-${f}.mp4`);
    add(`film:${f}:poster`, `video/rawasin-${f}-poster.jpg`);
  }

  const order: Record<string, number> = {};
  let n = 0;
  for (const r of rows) {
    const abs = path.join(PUB, r.rel);
    let size = 0;
    try { size = statSync(abs).size; } catch { console.warn("missing", r.rel); continue; }
    const ext = path.extname(r.rel).toLowerCase();
    await prisma.projectAsset.create({ data: { projectId: project.id, slot: r.slot, path: `/media/s/${r.rel}`, name: path.basename(r.rel), mime: MIME[ext] ?? "application/octet-stream", size, sortOrder: (order[r.slot] = (order[r.slot] ?? -1) + 1) } });
    n++;
  }
  console.log(`Rawasin: structure + ${n} files imported.`);
}
main().finally(() => prisma.$disconnect());
