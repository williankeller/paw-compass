// Curated pet-gear picks by category, loaded from content/gear/. This is a
// reference list, not a store: each pick is described by what it is and why it
// earns a place, in plain criteria, not as a review of one branded product.
//
// Buy links are optional. A pick only shows a "where to buy" button once a
// real, checked product link exists (no invented products). Product URLs decay
// (discontinued SKUs, moved listings), so a dead link is a one-line JSON fix
// and picks render fine without one. Chewy is the primary merchant; Amazon is
// a fallback for items Chewy does not carry.

import { assertSameKeys, cachedByLocale, loadCollection } from "./content/load";
import { gearEntrySchema, gearTextSchema } from "./content/schemas";
import type { Locale } from "./i18n";

export type Species = "dog" | "cat" | "both";

export type Merchant = "chewy" | "amazon";

export type BuyLink = {
  merchant: Merchant;
  url: string;
};

export type GearPick = {
  /** Stable id, unique within its category. */
  id: string;
  /** Category-level name, not a brand (e.g. "Crate with a divider"). */
  name: string;
  /** Bootstrap icon class, e.g. "bi-house-door". */
  icon: string;
  species: Species;
  /** One short line: the honest reason this pick is on the list. */
  why: string;
  /** Checked product links. Undefined until we have real ones. */
  buy?: BuyLink[];
  /** Optional cross-link into our own content. */
  relatedHref?: string;
  relatedLabel?: string;
};

export type GearCategory = {
  slug: string;
  title: string;
  /** Bootstrap icon class for the category. */
  icon: string;
  /** Bootstrap text color used to tint icons on this category's pages. */
  color: string;
  /** Short lead shown on the hub and at the top of the category page. */
  intro: string;
  picks: GearPick[];
};

export const SPECIES_LABEL: Record<Species, string> = {
  dog: "Dogs",
  cat: "Cats",
  both: "Dogs & cats",
};

export const MERCHANT_LABEL: Record<Merchant, string> = {
  chewy: "Chewy",
  amazon: "Amazon",
};

/** All gear categories, in hub display order. */
export const getGearCategories = cachedByLocale((locale: Locale): GearCategory[] =>
  loadCollection("gear", gearEntrySchema, gearTextSchema, locale)
    .sort((a, b) => a.entry.order - b.entry.order)
    .map(({ slug, entry, text, textFile }) => {
      const ids = entry.picks.map((p) => p.id);
      const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
      if (dupes.length)
        throw new Error(`content/gear/${slug}/entry.json: duplicate pick ids: ${dupes.join(", ")}`);
      assertSameKeys(ids, text.picks, textFile, "picks");
      return {
        slug,
        title: text.title,
        icon: entry.icon,
        color: entry.color,
        intro: text.intro,
        picks: entry.picks.map((p) => ({ ...p, ...text.picks[p.id] })),
      };
    }),
);

export function getGearCategory(slug: string, locale?: Locale): GearCategory | null {
  return getGearCategories(locale).find((c) => c.slug === slug) ?? null;
}
