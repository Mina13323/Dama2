/**
 * Named places on the Rawasin pages, used by Rawasin copy and components to link
 * between sections of the Rawasin page. Anchors match the section and tab
 * ids declared in ./index.ts (checked by scripts/test-integrity.ts).
 *
 * Client-safe: imports only route helpers, never the registry.
 */
import type { Locale } from "../../index";
import { projectHref, type ProjectTarget } from "@/lib/routes";

const project = "rawasin";
const at = (anchor?: string): ProjectTarget => ({ project, anchor });

const places = {
  rawasin: () => at(),
  commercial: () => at("mall"),
  residential: () => at("apartments"),
  "residential-architecture": () => at("architecture"),
  "residential-lifestyle": () => at("amenities"),
  "residential-apartments": () => at("apartments"),
  "residential-apartment": (type?: string) => at(`apartments-${type}`),
  "residential-location": () => at("location"),
  mall: () => at("mall"),
  "mall-master-plan": () => at("mall"),
  "mall-floors": () => at("floors"),
  "mall-floor": (floor?: string) => at(`floors-${floor}`),
  "mall-units": () => at("units"),
  "mall-unit": (unit?: string) => at(`units-${unit}`),
  "mall-medical": () => at("mall-services"),
  "mall-lifestyle": () => at("mall-services"),
  "mall-operations": () => at("mall-services"),
  "mall-partners": () => at("partners"),
  "mall-location": () => at("location"),
} satisfies Record<string, (param?: string) => ProjectTarget>;

export type RawasinPlace = keyof typeof places;

/** Link target for a Rawasin place; `param` is the apartment type, floor or unit id. */
export function rawasinLink(place: RawasinPlace, param?: string): ProjectTarget {
  return places[place](param);
}

export function rawasinHref(place: RawasinPlace, locale: Locale, param?: string): string {
  return projectHref(rawasinLink(place, param), locale);
}
