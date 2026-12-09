import type { ContentKind } from "@prisma/client";

/** What each content section calls things and which extra fields it uses. */
export type KindConfig = {
  kind: ContentKind;
  route: "projects" | "news" | "careers";
  plural: string;
  singular: string;
  categoryLabel: string;
  categoryOptions?: string[];
  showLocation: boolean;
  dateLabel?: string;
  showJobType: boolean;
  showImage: boolean;
};

export const KINDS: Record<string, KindConfig> = {
  projects: {
    kind: "PROJECT",
    route: "projects",
    plural: "Projects",
    singular: "project",
    categoryLabel: "Type",
    categoryOptions: ["Residential", "Commercial", "Mixed-use", "Hospitality"],
    showLocation: true,
    showJobType: false,
    showImage: true,
  },
  news: {
    kind: "NEWS",
    route: "news",
    plural: "News",
    singular: "article",
    categoryLabel: "Category",
    categoryOptions: ["Company", "Projects", "Events", "Press"],
    showLocation: false,
    dateLabel: "Publication date",
    showJobType: false,
    showImage: true,
  },
  careers: {
    kind: "CAREER",
    route: "careers",
    plural: "Careers",
    singular: "job opening",
    categoryLabel: "Department",
    categoryOptions: ["Sales", "Engineering", "Design", "Finance", "Operations", "Marketing"],
    showLocation: true,
    dateLabel: "Closing date",
    showJobType: true,
    showImage: false,
  },
};

export const kindByRoute = (r: string) => KINDS[r];
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
