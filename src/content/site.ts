/**
 * Site-wide data that does not change between languages.
 *
 * All imagery is now local: no third-party image hosts are used at runtime.
 * Photography currently in /public is architectural art direction carried over
 * from the existing site; it must be replaced with approved DAMA project
 * photography before publication (see docs/IMPLEMENTATION.md).
 *
 * `contact` and `social` were carried over from the original site and have NOT
 * been independently verified. They are listed in the "information required
 * from DAMA" section of the implementation report.
 */

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const asset = (path: string) => `${basePath}${path}`;

/** Corporate imagery is drawn from the Rawasin renders only (1600 px variants); generic stock-style files were retired. */
const rr = (name: string) => asset(`/images/rawasin/gallery/residential/${name}-md.webp`);

export const images = {
  hero: rr("rawasin-20-facade-jacaranda"),
  heroSlides: [
    rr("rawasin-20-facade-jacaranda"),
    rr("rawasin-13-facade-corner"),
    rr("rawasin-28-aerial-roundabout"),
  ],
  featured: rr("rawasin-19-facade-screens"),
  courtyard: asset("/images/story-courtyard.webp"),
  courtyardTree: asset("/images/story-detail-tree.webp"),
  courtyardPalms: asset("/images/story-detail-palms.webp"),
  rawasinAerial: asset("/images/rawasin-aerial.webp"),
  lifestyleEntrance: asset("/images/lifestyle-entrance.webp"),
  lifestyleTree: asset("/images/lifestyle-tree.webp"),
  story: rr("rawasin-12-street-jacaranda"),
  lifestyle: rr("rawasin-14-facade-courtyard-trees"),
  lifestyleThemes: [
    rr("rawasin-14-facade-courtyard-trees"),
    rr("rawasin-12-street-jacaranda"),
    asset("/images/dama-courtyard-living.jpg"),
  ],
  values: [
    asset("/images/story-detail-tree.webp"),
    rr("rawasin-12-street-jacaranda"),
    asset("/images/story-detail-palms.webp"),
    asset("/images/lifestyle-entrance.webp"),
  ],
  news: [rr("rawasin-19-facade-screens"), rr("rawasin-23-facade-row"), rr("rawasin-12-street-jacaranda")],
  cta: rr("rawasin-10-gate-front"),
  about: {
    hero: rr("rawasin-23-facade-row"),
    who: rr("rawasin-12-street-jacaranda"),
    whoDetail: rr("rawasin-25-screen-passage"),
    story: rr("rawasin-24-street-axis"),
    storyDetail: rr("rawasin-19-facade-screens"),
    vision: rr("rawasin-20-facade-jacaranda"),
    mission: asset("/images/lifestyle-entrance.webp"),
    cta: rr("rawasin-10-gate-front"),
  },
  projectsHero: asset("/images/rawasin-aerial-masterplan.jpg"),
} as const;

// Project data lives in ./projects (single source of truth).
export { projects, type ProjectSlug } from "./projects";
export { newsArticles, getNewsArticles, getNewsArticle } from "./news";
export { careerPositions, getCareerPositions, getCareerPosition } from "./careers";

/**
 * Contact channels carried over from the previous site. NOT independently
 * verified: `contactVerified` keeps them out of the public UI until DAMA signs off.
 */
export const contactVerified = false;
export const socialVerified = false;
export const legalVerified = false;

/** Contact details supplied by DAMA (footer). Independent of the legacy `contact` block below. */
export const officialContact = {
  hotline: "19429",
  phone: "01001445148",
  email: "contact@damadev.com",
  offices: [
    { id: "cairo", label: { en: "Cairo Branch", ar: "فرع القاهرة" }, mapUrl: "https://www.google.com/maps?q=30.0137319,31.435488&z=17&hl=en" },
    { id: "sohag", label: { en: "Headquarters — Sohag", ar: "المقر الرئيسي — سوهاج" }, mapUrl: "https://maps.app.goo.gl/F6EzswBVSh8d9RMw8?g_st=awb" },
  ],
};
export const contact = {
  phone: "+20 2 2810 5000",
  email: "info@damadevelopments.com",
  salesEmail: "sales@damadevelopments.com",
  address: "Road 90, North Investors Area, New Cairo, Egypt",
  addressAr: "شارع التسعين، منطقة المستثمرين الشمالية، القاهرة الجديدة، مصر",
  mapUrl: "https://maps.google.com/?q=New+Cairo+Egypt",
  /** WhatsApp number, digits only with country code. Placeholder: set to the sales WhatsApp line once DAMA confirms it. */
  whatsapp: "201001445148",
  workingHours: "Sunday – Thursday, 9:00 AM – 6:00 PM (EET)",
  workingHoursAr: "الأحد – الخميس، 9:00 صباحًا – 6:00 مساءً (توقيت القاهرة)",
};

/** Social URLs carried over from the previous site — pending verification. */
export const social: { label: "Instagram" | "LinkedIn" | "YouTube" | "Facebook"; href: string }[] = [
  { label: "Instagram", href: "https://instagram.com/damadevelopments" },
  { label: "LinkedIn", href: "https://linkedin.com/company/damadevelopments" },
  { label: "Facebook", href: "https://facebook.com/damadevelopments" },
  { label: "YouTube", href: "https://youtube.com/@damadevelopments" },
];

/**
 * Leadership details. Empty `name`/`portrait` render clearly
 * marked placeholders; `linkedin` is only shown when provided.
 */
export const leadership: { role: "ceo" | "coo"; name: string; portrait: string; bio?: { en: string; ar: string }; highlights?: { en: string[]; ar: string[] } }[] = [
  /** Name stays empty until DAMA supplies it. Biography and highlights are draft copy from the site's own text, pending DAMA approval. */
  {
    role: "ceo",
    name: "",
    portrait: "/images/leadership/ceo.webp",
    bio: {
      en: "DAMA is led with a focus on people, place and long-term value. The ambition is to create refined urban communities in Upper Egypt that combine quality, thoughtful design and an authentic Egyptian identity.",
      ar: "تُدار داما بتركيز على الإنسان والمكان والقيمة طويلة المدى. وطموحها إنشاء مجتمعات عمرانية راقية في صعيد مصر تجمع بين الجودة والتصميم المدروس والهوية المصرية الأصيلة.",
    },
    highlights: {
      en: ["An authentic Egyptian identity in every development", "Services and spaces shaped around real daily needs", "Places made for generations, not just for today"],
      ar: ["هوية مصرية أصيلة في كل مشروع", "خدمات ومساحات مصممة حول احتياجات الحياة اليومية", "أماكن تُبنى للأجيال لا لليوم فقط"],
    },
  },
  /** Hidden until DAMA supplies the COO's profile (Eng. Mahmoud, from the company profile). */
  { role: "coo", name: "", portrait: "" },
];

/** Verified partners only, with official logo files in /public/partners. */
export const partners: { name: string; logo: string; href?: string }[] = [];
