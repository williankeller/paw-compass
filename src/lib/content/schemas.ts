// Zod schemas for everything under content/. They are the single source of
// truth for the JSON shape: the loader validates every file against them, so a
// malformed entry fails the build (and the tests) with a readable message.
//
// Each entry is a folder with two kinds of files:
//   entry.json     language-neutral facts (verdicts, ids, links, sources)
//   <locale>.json  translatable text (names, notes, labels)
// Verdicts only ever live in entry.json, so a translation cannot change one.

import { z } from "zod";

const text = z.string().trim().min(1, "must not be empty");

export const verdictSchema = z.enum(["safe", "caution", "danger"]);

export const sourceSchema = z.strictObject({
  /** Publisher or page title, e.g. "ASPCA Animal Poison Control". */
  name: text,
  url: z.url({ protocol: /^https$/ }),
});

export type Source = z.infer<typeof sourceSchema>;

const internalHref = z
  .string()
  .regex(/^\/[a-z0-9\-/]*$/, "must be an internal path like /foods/chocolate");

// Foods and plants ---------------------------------------------------------

export const safetyEntrySchema = z.strictObject({
  verdict: z.strictObject({ dog: verdictSchema, cat: verdictSchema }),
  /** Optional link to a dedicated "my pet just ate this" page. */
  emergencyHref: internalHref.optional(),
  /** Where the verdict was checked. Required for new entries (see CONTRIBUTING.md). */
  sources: z.array(sourceSchema).optional(),
  /** Slugs of related entries in the same collection, linked from the page. */
  related: z.array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "must be a slug")).optional(),
  /** Date (YYYY-MM-DD) the facts were last checked against the sources. */
  reviewed: z.iso.date().optional(),
});

const safetyTextBase = {
  name: text,
  note: z.strictObject({ dog: text, cat: text }),
  /** Signs to watch for if a pet ate it (worst common case). */
  symptoms: z.array(text).min(1),
  /** 2-3 sentence explainer shown on the detail page. */
  detail: text,
};

export const foodTextSchema = z.strictObject({
  ...safetyTextBase,
  /** Short display name for chips and lists (defaults to name). */
  short: text.optional(),
  // Optional long-form sections. Each one renders under its own heading.
  /** How much is a problem (or, for safe foods, how much is fine). */
  amount: text.optional(),
  /** When signs usually show up after eating it. */
  timeline: text.optional(),
  /** Ordered steps if a pet ate it. */
  whatToDo: z.array(text).min(1).optional(),
  /** How to share it safely (safe and caution foods). */
  serving: z.array(text).min(1).optional(),
  /** Extra questions and answers, also published as FAQ structured data. */
  faq: z
    .array(z.strictObject({ q: text, a: text }))
    .min(1)
    .optional(),
});

export const plantTextSchema = z.strictObject({
  ...safetyTextBase,
  /** Common alternate names, shown and searchable. */
  aka: text.optional(),
});

// Checklists ---------------------------------------------------------------

const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "must be kebab-case");

export const checklistEntrySchema = z.strictObject({
  sections: z.array(z.strictObject({ id, items: z.array(id).min(1) })).min(1),
});

export const checklistTextSchema = z.strictObject({
  title: text,
  intro: text,
  /** Section title by section id. */
  sections: z.record(z.string(), text),
  /** Item text by item id. */
  items: z.record(z.string(), z.strictObject({ label: text, note: text.optional() })),
});

// Gear ---------------------------------------------------------------------

export const speciesSchema = z.enum(["dog", "cat", "both"]);
export const merchantSchema = z.enum(["chewy", "amazon"]);

const bootstrapIcon = z
  .string()
  .regex(/^bi-[a-z0-9-]+$/, "must be a Bootstrap icon class like bi-house-door");

export const gearEntrySchema = z.strictObject({
  /** Display order on the gear hub (1 first). */
  order: z.number().int().positive(),
  icon: bootstrapIcon,
  /** Bootstrap text color used to tint icons on this category's pages. */
  color: z.string().regex(/^[a-z]+$/),
  picks: z
    .array(
      z.strictObject({
        id,
        icon: bootstrapIcon,
        species: speciesSchema,
        /** Real, checked product links only. Omit until one exists. */
        buy: z
          .array(z.strictObject({ merchant: merchantSchema, url: z.url({ protocol: /^https$/ }) }))
          .min(1)
          .optional(),
        relatedHref: internalHref.optional(),
      }),
    )
    .min(1),
});

export const gearTextSchema = z.strictObject({
  title: text,
  /** Short lead shown on the hub and at the top of the category page. */
  intro: text,
  /** Pick text by pick id. */
  picks: z.record(
    z.string(),
    z.strictObject({
      /** Category-level name, not a brand (e.g. "Crate with a divider"). */
      name: text,
      /** One short line: the honest reason this pick is on the list. */
      why: text,
      relatedLabel: text.optional(),
    }),
  ),
});

// Hotlines -----------------------------------------------------------------

export const hotlineSchema = z.strictObject({
  name: text,
  phone: text,
  fee: text,
  /** Official page where the number was checked. */
  source: z.url({ protocol: /^https$/ }),
});

/** Poison-control hotlines by ISO 3166 region code (e.g. "US"), then by id. */
export const hotlinesSchema = z.record(z.string().regex(/^[A-Z]{2}$/), z.record(id, hotlineSchema));
