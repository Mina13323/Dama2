/**
 * Rawasin: one page, /developments/rawasin, holding the compound and the mall as
 * anchored sections. Floors and unit types are tabs. Content lives in ./project,
 * ./mall, ./story, ./media and ./blocks.
 */
import type { Locale } from "../../index";
import type { Localized, Project, Section, SectionPart } from "../types";
import { pick, type BlockSet } from "../../blocks";
import { mergeBento } from "../../bento";
import { rawasinProject } from "./project";
import { floorIds, rawasinMall, unitTypeIds, type FloorId } from "./mall";
import { rawasinStory } from "./story";
import { rawasinVideos } from "./media";
import { res } from "../../assets";
import {
  apartmentsBlocks,
  architectureBlocks,
  floorDetailBlocks,
  lifestyleBlocks,
  mallLifestyleBlocks,
  mallOverviewBlocks,
  medicalBlocks,
  operationsBlocks,
  rawasinHubBlocks,
  residentialLocationBlocks,
} from "./blocks";

export { rawasinProject } from "./project";

const L = (en: string, ar: string): Localized<string> => ({ en, ar });
const both = <T,>(f: (l: Locale) => T): Localized<T> => ({ en: f("en"), ar: f("ar") });

/** Several existing blocks shown as one bento grid (copy reused verbatim, see content/bento). */
const merged = (id: string, from: (l: Locale) => BlockSet, ids: string[]): SectionPart => ({
  type: "blocks",
  from: (l: Locale) => {
    const set = from(l);
    const missing = ids.filter((k) => !set[k]);
    if (missing.length) throw new Error(`merged("${id}"): unknown block ids ${missing.join(", ")}`);
    return { [id]: mergeBento(id, pick(set, ids)) };
  },
  ids: [id],
});

/** A slice of MallPageView, the bespoke Rawasin Mall component. */
const mallView = (sections: string[], floorIds?: FloorId[]): SectionPart => ({
  type: "custom",
  component: "rawasin.mall",
  props: floorIds ? { sections, floorIds } : { sections },
});


/* ------------------------------------------------------------------ */
/* One page: /developments/rawasin (residential and mall together)      */
/* ------------------------------------------------------------------ */
const section = (id: string, en: string, ar: string, parts: SectionPart[]): Section => ({ id, label: L(en, ar), parts });

const hub: Section[] = [
  section("overview", "Overview", "نظرة عامة", [
    { type: "custom", component: "rawasin.hero" },
    { type: "blocks", from: rawasinHubBlocks, ids: ["positioning"] },
  ]),
  section("walkthrough", "Walk Through Rawasin", "جولة داخل رواسين", [{ type: "custom", component: "rawasin.walkthrough" }]),
  section("architecture", "Architecture", "العمارة", [{ type: "blocks", from: architectureBlocks, ids: ["identity", "between"] }]),
  section("apartments", "Homes & apartment plans", "الوحدات ومخططات الشقق", [
    { type: "apartmentShowcase" },
    { type: "blocks", from: apartmentsBlocks, ids: ["finishing"] },
  ]),
  section("amenities", "Community & amenities", "المجتمع والمرافق", [
    { type: "lifestyle" },
    { type: "custom", component: "rawasin.clubhouse" },
    { type: "custom", component: "rawasin.mosque" },
    { type: "blocks", from: lifestyleBlocks, ids: ["access"] },
  ]),
  section("smart", "Smart living & sustainability", "الحياة الذكية والاستدامة", [{ type: "custom", component: "rawasin.smart" }]),
  section("mall", "Rawasin Mall", "رواسين مول", [
    merged("intro", mallOverviewBlocks, ["concept", "specs"]),
    merged("levels", mallOverviewBlocks, ["levels"]),
  ]),
  section("floors", "Floor plans", "مخططات الأدوار", [
    // The explorer switches between all five plans; the tabs carry each floor's own copy.
    mallView(["floors"]),
    {
      type: "tabs",
      tabs: floorIds.map((id) => ({
        id,
        label: both((l) => rawasinMall[l].floors.list.find((f) => f.id === id)!.label),
        parts: [merged("floor", (l: Locale) => floorDetailBlocks(l, id), ["focus"])],
      })),
    },
  ]),
  section("units", "Unit types", "أنواع الوحدات", [
    {
      type: "tabs",
      tabs: unitTypeIds.map((unit) => ({
        id: unit,
        label: both((l) => rawasinMall[l].unitTypes[unit].title),
        parts: [{ type: "custom", component: "rawasin.mall.unitType", props: { unit } }],
      })),
    },
  ]),
  section("mall-services", "Mall services", "خدمات المول", [
    merged("medical", medicalBlocks, ["concept", "departments"]),
    merged("leisure", mallLifestyleBlocks, ["dining", "family", "fitness"]),
    merged("services", operationsBlocks, ["scope", "parking", "safety"]),
  ]),
  section("location", "Location", "الموقع", [{ type: "blocks", from: residentialLocationBlocks, ids: ["where"] }]),
  section("partners", "Partners", "الشركاء", [mallView(["partners"])]),
  section("enquire", "Enquire", "استفسر", [mallView(["enquire"])]),
];

export const rawasin: Project = {
  ...rawasinProject,
  featured: true,
  navLabel: L("Rawasin", "رواسين"),
  films: {
    residential: { video: rawasinVideos.residential, copy: both((l) => rawasinStory[l].videos.residential) },
    mosque: { video: rawasinVideos.mosque, copy: both((l) => rawasinStory[l].videos.mosque) },
  },
  hubHero: {
    image: both((l) => ({ src: res(l).aerial2.src, alt: res(l).aerial2.alt })),
    tagline: both((l) => rawasinProject.copy[l].overview.titleLines.join(" ").replace(/\*/g, "")),
  },
  hub,
  branches: [],
};
