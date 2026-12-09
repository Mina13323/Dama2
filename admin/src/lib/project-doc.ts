import { z } from "zod";

/**
 * Structure of a project, mirroring the website's `src/content/projects/types.ts`
 * (ProjectInfo + Project): listing copy, facts, amenities, components, apartment models,
 * films, hub sections and the media slots they use. Text is always { en, ar }.
 */
const str = (max = 600) => z.string().max(max);
const L = z.object({ en: str(), ar: str() });

export const FACT_ICONS = ["type", "units", "location", "status", "green", "style"] as const;
export const AMENITY_ICONS = ["clubhouse", "pool", "sports", "parks", "paths", "community"] as const;
export const CATEGORIES = ["residential", "commercial", "mixed-use"] as const;
/** Part types the website's section renderer understands (see SectionPart in the website). */
export const PART_TYPES = ["hero", "overview", "lifestyle", "location", "masterPlan", "apartmentShowcase", "inquiry", "branches", "film", "tabs", "blocks", "custom"] as const;

const copyText = z.object({
  location: str(200),
  summary: str(600),
  intro: str(800),
  overviewTitle: str(200),
  overviewParagraphs: z.array(str(2000)).max(10),
  lifestyleTitle: str(200),
  lifestyleBody: str(2000),
  locationNote: str(1000),
});

export const projectDocSchema = z.object({
  categories: z.array(z.enum(CATEGORIES)).max(3),
  featured: z.boolean(),
  mapUrl: str(500),
  nav: L,
  hubTagline: L,
  copy: z.object({ en: copyText, ar: copyText }),
  facts: z.array(z.object({ icon: z.enum(FACT_ICONS), en: z.object({ label: str(100), value: str(200) }), ar: z.object({ label: str(100), value: str(200) }) })).max(12),
  amenities: z.array(z.object({ icon: z.enum(AMENITY_ICONS), en: str(150), ar: str(150) })).max(16),
  components: z.array(z.object({ href: str(120), en: z.object({ name: str(120), description: str(1000) }), ar: z.object({ name: str(120), description: str(1000) }) })).max(10),
  models: z
    .array(
      z.object({
        id: str(60),
        bedrooms: z.number().int().min(0).max(20),
        en: z.object({ type: str(80), area: str(80), name: str(120), description: str(1000), highlights: z.array(str(200)).max(8) }),
        ar: z.object({ type: str(80), area: str(80), name: str(120), description: str(1000), highlights: z.array(str(200)).max(8) }),
      }),
    )
    .max(40),
  floors: z.array(z.object({ id: str(60), en: str(100), ar: str(100) })).max(30),
  galleries: z.array(z.object({ id: str(60), en: str(100), ar: str(100) })).max(20),
  films: z
    .array(
      z.object({
        id: str(60),
        seconds: z.number().int().min(0).max(36000),
        en: z.object({ eyebrow: str(100), title: str(200), body: str(1000), label: str(100) }),
        ar: z.object({ eyebrow: str(100), title: str(200), body: str(1000), label: str(100) }),
      }),
    )
    .max(10),
  sections: z.array(z.object({ id: str(60), en: str(100), ar: str(100), nav: z.boolean(), parts: z.array(str(80)).max(20) })).max(40),
});

export type ProjectDoc = z.infer<typeof projectDocSchema>;

export const emptyDoc = (): ProjectDoc => {
  const c = { location: "", summary: "", intro: "", overviewTitle: "", overviewParagraphs: [""], lifestyleTitle: "", lifestyleBody: "", locationNote: "" };
  return {
    categories: ["residential"],
    featured: false,
    mapUrl: "",
    nav: { en: "", ar: "" },
    hubTagline: { en: "", ar: "" },
    copy: { en: { ...c }, ar: { ...c } },
    facts: [],
    amenities: [],
    components: [],
    models: [],
    floors: [],
    galleries: [{ id: "main", en: "Gallery", ar: "المعرض" }],
    films: [],
    sections: [
      { id: "overview", en: "Overview", ar: "نظرة عامة", nav: true, parts: ["hero", "overview"] },
      { id: "location", en: "Location", ar: "الموقع", nav: true, parts: ["location"] },
      { id: "enquire", en: "Enquire", ar: "استفسر", nav: true, parts: ["inquiry"] },
    ],
  };
};

export function parseDoc(json: string | null | undefined): ProjectDoc {
  if (!json) return emptyDoc();
  try {
    const r = projectDocSchema.safeParse(JSON.parse(json));
    return r.success ? r.data : emptyDoc();
  } catch {
    return emptyDoc();
  }
}

/** A place where files go. Fixed slots plus one per model, floor, gallery and film in the document. */
export type Slot = { id: string; label: string; hint: string; multi: boolean; accept: "image" | "pdf" | "video"; group: string };

export function slotsFor(doc: ProjectDoc): Slot[] {
  const s: Slot[] = [
    { id: "cover", label: "Card image", hint: "Landscape image on project cards and listings.", multi: false, accept: "image", group: "Main images" },
    { id: "hubHero", label: "Page hero image", hint: "Wide landscape image at the top of the project page. Alt text is shown in both languages.", multi: false, accept: "image", group: "Main images" },
    { id: "overview", label: "Overview image", hint: "Image beside the overview text.", multi: false, accept: "image", group: "Main images" },
    { id: "lifestyle", label: "Lifestyle images", hint: "Up to three images for the lifestyle section.", multi: true, accept: "image", group: "Main images" },
    { id: "masterPlan", label: "Master plan image", hint: "Top-view plan of the whole project.", multi: false, accept: "image", group: "Plans & documents" },
    { id: "masterPlanPdf", label: "Master plan PDF", hint: "Optional downloadable PDF.", multi: false, accept: "pdf", group: "Plans & documents" },
    { id: "brochure", label: "Brochure (PDF)", hint: "Optional project brochure.", multi: false, accept: "pdf", group: "Plans & documents" },
  ];
  for (const g of doc.galleries) s.push({ id: `gallery:${g.id}`, label: `Gallery: ${g.en || g.id}`, hint: "Renders and photos, in display order.", multi: true, accept: "image", group: "Galleries" });
  for (const m of doc.models) s.push({ id: `apartment:${m.id}`, label: `Plan: ${m.en.type || m.id}`, hint: "Floor plan image of this apartment type.", multi: false, accept: "image", group: "Apartment plans" });
  for (const f of doc.floors) s.push({ id: `floor:${f.id}`, label: `Floor plan: ${f.en || f.id}`, hint: "Plan image of this floor.", multi: false, accept: "image", group: "Floor plans" });
  for (const f of doc.films) {
    s.push({ id: `film:${f.id}`, label: `Film: ${f.en.title || f.id}`, hint: "MP4 or WebM, compressed for the web (about 1–2 Mbps).", multi: false, accept: "video", group: "Films" });
    s.push({ id: `film:${f.id}:poster`, label: `Poster: ${f.en.title || f.id}`, hint: "Still image shown before the film plays.", multi: false, accept: "image", group: "Films" });
  }
  return s;
}

export const ACCEPT = {
  image: { mimes: ["image/jpeg", "image/png", "image/webp", "image/avif"], exts: [".jpg", ".jpeg", ".png", ".webp", ".avif"], maxMb: 25 },
  pdf: { mimes: ["application/pdf"], exts: [".pdf"], maxMb: 50 },
  video: { mimes: ["video/mp4", "video/webm"], exts: [".mp4", ".webm"], maxMb: 300 },
} as const;
