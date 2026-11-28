// New-pet checklists, loaded from content/checklists/. Progress is stored in
// localStorage per checklist slug (see ChecklistView), so item ids must stay
// stable once shipped, or saved progress silently resets for returning
// visitors.

import { assertSameKeys, cachedByLocale, loadCollection } from "./content/load";
import { checklistEntrySchema, checklistTextSchema } from "./content/schemas";
import type { Locale } from "./i18n";

export type ChecklistItem = {
  id: string;
  label: string;
  note?: string;
};

export type ChecklistSection = {
  id: string;
  title: string;
  items: ChecklistItem[];
};

export type Checklist = {
  slug: string;
  title: string;
  intro: string;
  sections: ChecklistSection[];
};

export const getChecklists = cachedByLocale((locale: Locale): Checklist[] =>
  loadCollection("checklists", checklistEntrySchema, checklistTextSchema, locale).map(
    ({ slug, entry, text, textFile }) => {
      const itemIds = entry.sections.flatMap((s) => s.items);
      const dupes = itemIds.filter((id, i) => itemIds.indexOf(id) !== i);
      if (dupes.length)
        throw new Error(
          `content/checklists/${slug}/entry.json: duplicate item ids: ${dupes.join(", ")}`,
        );
      assertSameKeys(
        entry.sections.map((s) => s.id),
        text.sections,
        textFile,
        "section titles",
      );
      assertSameKeys(itemIds, text.items, textFile, "items");
      return {
        slug,
        title: text.title,
        intro: text.intro,
        sections: entry.sections.map((s) => ({
          id: s.id,
          title: text.sections[s.id],
          items: s.items.map((id) => ({ id, ...text.items[id] })),
        })),
      };
    },
  ),
);

export function getChecklist(slug: string, locale?: Locale): Checklist | null {
  return getChecklists(locale).find((c) => c.slug === slug) ?? null;
}
