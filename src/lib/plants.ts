// "Is this plant toxic to pets?" entries, loaded from content/plants/. Each
// folder there is one plant and becomes a static page at /plants/<slug>. See
// CONTRIBUTING.md for how to add or edit one (and the sourcing rules).

import { cachedByLocale, loadCollection } from "./content/load";
import { plantTextSchema, safetyEntrySchema, type Source } from "./content/schemas";
import type { Locale } from "./i18n";
import { VERDICT_RANK, type Verdict } from "./verdict";

export type PlantEntry = {
  slug: string;
  name: string;
  /** Common alternate names, shown and searchable. */
  aka?: string;
  dog: { verdict: Verdict; note: string };
  cat: { verdict: Verdict; note: string };
  symptoms: string[];
  detail: string;
  sources: Source[];
};

/** All plants, sorted by slug. */
export const getPlants = cachedByLocale((locale: Locale): PlantEntry[] =>
  loadCollection("plants", safetyEntrySchema, plantTextSchema, locale).map(
    ({ slug, entry, text }) => ({
      slug,
      name: text.name,
      aka: text.aka,
      dog: { verdict: entry.verdict.dog, note: text.note.dog },
      cat: { verdict: entry.verdict.cat, note: text.note.cat },
      symptoms: text.symptoms,
      detail: text.detail,
      sources: entry.sources ?? [],
    }),
  ),
);

export function getPlant(slug: string, locale?: Locale): PlantEntry | null {
  return getPlants(locale).find((p) => p.slug === slug) ?? null;
}

/** Plants ordered: dangers first (cat verdict counts too), then caution, then safe. */
export function plantsByRisk(locale?: Locale): PlantEntry[] {
  const worst = (p: PlantEntry) =>
    Math.min(VERDICT_RANK[p.dog.verdict], VERDICT_RANK[p.cat.verdict]);
  return [...getPlants(locale)].sort((a, b) => worst(a) - worst(b) || a.name.localeCompare(b.name));
}
