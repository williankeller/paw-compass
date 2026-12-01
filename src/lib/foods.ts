// "Can my pet eat this?" entries, loaded from content/foods/. Each folder there
// is one food and becomes a static page at /foods/<slug>. See CONTRIBUTING.md
// for how to add or edit one (and the sourcing rules).

import { cachedByLocale, loadCollection } from "./content/load";
import { foodTextSchema, safetyEntrySchema, type Source } from "./content/schemas";
import type { Locale } from "./i18n";
import { VERDICT_RANK, type Verdict } from "./verdict";

export type FoodEntry = {
  slug: string;
  name: string;
  /** Short display name for chips and lists (defaults to name). */
  short?: string;
  dog: { verdict: Verdict; note: string };
  cat: { verdict: Verdict; note: string };
  /** Signs to watch for if a pet ate it (worst common case). */
  symptoms: string[];
  /** 2-3 sentence explainer shown on the detail page. */
  detail: string;
  /** Optional link to a dedicated "just ate this" emergency guide. */
  emergencyHref?: string;
  sources: Source[];
  related: string[];
  reviewed?: string;
  amount?: string;
  timeline?: string;
  whatToDo?: string[];
  serving?: string[];
  faq?: { q: string; a: string }[];
};

/** All foods, sorted by slug. */
export const getFoods = cachedByLocale((locale: Locale): FoodEntry[] =>
  loadCollection("foods", safetyEntrySchema, foodTextSchema, locale).map(
    ({ slug, entry, text }) => ({
      slug,
      name: text.name,
      short: text.short,
      dog: { verdict: entry.verdict.dog, note: text.note.dog },
      cat: { verdict: entry.verdict.cat, note: text.note.cat },
      symptoms: text.symptoms,
      detail: text.detail,
      emergencyHref: entry.emergencyHref,
      sources: entry.sources ?? [],
      related: entry.related ?? [],
      reviewed: entry.reviewed,
      amount: text.amount,
      timeline: text.timeline,
      whatToDo: text.whatToDo,
      serving: text.serving,
      faq: text.faq,
    }),
  ),
);

export function getFood(slug: string, locale?: Locale): FoodEntry | null {
  return getFoods(locale).find((f) => f.slug === slug) ?? null;
}

/** Foods ordered: dangers first, then cautions, then safe, alphabetical within. */
export function foodsByRisk(locale?: Locale): FoodEntry[] {
  return [...getFoods(locale)].sort(
    (a, b) =>
      VERDICT_RANK[a.dog.verdict] - VERDICT_RANK[b.dog.verdict] || a.name.localeCompare(b.name),
  );
}
