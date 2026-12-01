// Checks every file under content/. These run in CI, so a contributor gets a
// clear failure for a malformed entry, a broken internal link, or a missing
// translation key before anything is merged.

import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getChecklists } from "@/lib/checklists";
import { CONTENT_DIR, listSlugs, parseFile } from "@/lib/content/load";
import {
  checklistTextSchema,
  foodTextSchema,
  gearTextSchema,
  hotlinesSchema,
  plantTextSchema,
} from "@/lib/content/schemas";
import { getFoods } from "@/lib/foods";
import { getGearCategories } from "@/lib/gear";
import { DEFAULT_LOCALE } from "@/lib/i18n";
import { getPlants } from "@/lib/plants";
import type { z } from "zod";

const COLLECTIONS: Record<string, z.ZodType> = {
  foods: foodTextSchema,
  plants: plantTextSchema,
  checklists: checklistTextSchema,
  gear: gearTextSchema,
};

const LOCALE_FILE = /^[a-z]{2}(-[A-Z]{2})?\.json$/;

function allJsonFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? allJsonFiles(p) : d.name.endsWith(".json") ? [p] : [];
  });
}

/** True when an internal href resolves to a page this app serves. */
function routeExists(href: string): boolean {
  const [, section, slug] = href.split("/");
  const dynamic: Record<string, string> = { foods: "foods", plants: "plants", gear: "gear" };
  if (slug && dynamic[section] && !href.split("/")[3]) {
    return fs.existsSync(path.join(CONTENT_DIR, dynamic[section], slug));
  }
  return fs.existsSync(
    path.join(process.cwd(), "src/app/[lang]", ...href.split("/").filter(Boolean), "page.tsx"),
  );
}

describe("content collections load and validate", () => {
  it("foods", () => expect(getFoods().length).toBeGreaterThan(0));
  it("plants", () => expect(getPlants().length).toBeGreaterThan(0));
  it("checklists", () =>
    expect(getChecklists().map((c) => c.slug)).toEqual(["new-kitten", "new-puppy"]));
  it("gear", () => expect(getGearCategories().length).toBeGreaterThan(0));
  it("hotlines", () => {
    const data = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "hotlines.json"), "utf8"));
    expect(() => hotlinesSchema.parse(data)).not.toThrow();
  });
});

describe.each(Object.entries(COLLECTIONS))("content/%s", (collection, textSchema) => {
  const slugs = listSlugs(collection);

  it.each(slugs)("%s has only entry.json and locale files", (slug) => {
    const files = fs.readdirSync(path.join(CONTENT_DIR, collection, slug));
    expect(files).toContain("entry.json");
    expect(files).toContain(`${DEFAULT_LOCALE}.json`);
    for (const f of files)
      expect(f === "entry.json" || LOCALE_FILE.test(f), `unexpected file ${f}`).toBe(true);
  });

  it.each(slugs)("%s translations validate and match the English keys", (slug) => {
    const dir = path.join(CONTENT_DIR, collection, slug);
    const english = parseFile(textSchema, path.join(dir, `${DEFAULT_LOCALE}.json`)) as Record<
      string,
      unknown
    >;
    for (const f of fs
      .readdirSync(dir)
      .filter((f) => LOCALE_FILE.test(f) && f !== `${DEFAULT_LOCALE}.json`)) {
      const translated = parseFile(textSchema, path.join(dir, f)) as Record<string, unknown>;
      // Keyed maps (checklist items, gear picks) must cover the same ids.
      for (const key of ["sections", "items", "picks"]) {
        if (english[key]) {
          expect(Object.keys(translated[key] as object).sort(), `${f} ${key}`).toEqual(
            Object.keys(english[key] as object).sort(),
          );
        }
      }
    }
  });
});

describe("links", () => {
  const hrefs = [
    ...getFoods().flatMap((f) => (f.emergencyHref ? [[`foods/${f.slug}`, f.emergencyHref]] : [])),
    ...getGearCategories().flatMap((c) =>
      c.picks.flatMap((p) => (p.relatedHref ? [[`gear/${c.slug}#${p.id}`, p.relatedHref]] : [])),
    ),
  ];

  it.each(hrefs)("%s links to an existing page (%s)", (_, href) => {
    expect(routeExists(href)).toBe(true);
  });

  it("related foods point to existing foods, not to themselves", () => {
    const slugs = new Set(getFoods().map((f) => f.slug));
    for (const f of getFoods()) {
      for (const r of f.related) {
        expect(slugs.has(r), `foods/${f.slug} -> ${r}`).toBe(true);
        expect(r, `foods/${f.slug}`).not.toBe(f.slug);
      }
    }
  });

  it("related links always come with a label", () => {
    for (const c of getGearCategories()) {
      for (const p of c.picks)
        expect(Boolean(p.relatedHref), `${c.slug}/${p.id}`).toBe(Boolean(p.relatedLabel));
    }
  });
});

// Em dash (U+2014) and en dash (U+2013), built from char codes so this file
// does not contain them either.
const DASHES = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`);

// UTF-8 text decoded as Windows-1252 ("são" saved as "sÃ£o").
const MOJIBAKE = /[\u00c2\u00c3][\u0080-\u00bf\u2018-\u203a\u0152-\u0178]|\u00e2\u20ac/;

describe("house style", () => {
  it("content has no broken encoding (mojibake)", () => {
    const offenders = allJsonFiles(CONTENT_DIR).filter((f) =>
      MOJIBAKE.test(fs.readFileSync(f, "utf8")),
    );
    expect(offenders.map((f) => path.relative(CONTENT_DIR, f))).toEqual([]);
  });

  it("content has no em or en dashes", () => {
    const offenders = allJsonFiles(CONTENT_DIR).filter((f) =>
      DASHES.test(fs.readFileSync(f, "utf8")),
    );
    expect(offenders.map((f) => path.relative(CONTENT_DIR, f))).toEqual([]);
  });
});
