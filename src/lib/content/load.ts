// Reads content collections from content/<collection>/<slug>/. Server-only:
// it uses the file system, so import it from server components, route
// handlers, and build-time code, never from a "use client" module.

import fs from "node:fs";
import path from "node:path";
import type { z } from "zod";
import { DEFAULT_LOCALE, type Locale } from "../i18n";

export const CONTENT_DIR = path.join(process.cwd(), "content");

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** A content file failed to parse or validate. The message names the file. */
export class ContentError extends Error {
  override name = "ContentError";
}

function rel(file: string): string {
  return path.relative(process.cwd(), file).split(path.sep).join("/");
}

function readJson(file: string): unknown {
  let raw: string;
  try {
    raw = fs.readFileSync(file, "utf8");
  } catch {
    throw new ContentError(`${rel(file)}: file is missing`);
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new ContentError(`${rel(file)}: invalid JSON (${(err as Error).message})`);
  }
}

export function parseFile<S extends z.ZodType>(schema: S, file: string): z.infer<S> {
  const result = schema.safeParse(readJson(file));
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`)
      .join("\n");
    throw new ContentError(`${rel(file)} is invalid:\n${issues}`);
  }
  return result.data;
}

/**
 * Throws unless `record` has exactly the keys in `ids`. Used to check that a
 * text file covers every id its entry.json declares, with no leftovers.
 */
export function assertSameKeys(
  ids: string[],
  record: Record<string, unknown>,
  file: string,
  what: string,
) {
  const missing = ids.filter((k) => !(k in record));
  const extra = Object.keys(record).filter((k) => !ids.includes(k));
  if (missing.length || extra.length) {
    const parts = [
      missing.length ? `missing ${what}: ${missing.join(", ")}` : "",
      extra.length ? `unknown ${what} (not in entry.json): ${extra.join(", ")}` : "",
    ].filter(Boolean);
    throw new ContentError(`${rel(file)}: ${parts.join("; ")}`);
  }
}

export type LoadedEntry<E, T> = {
  slug: string;
  entry: E;
  text: T;
  /** Locale the text actually came from (DEFAULT_LOCALE when falling back). */
  textLocale: Locale;
  /** Path of the text file, for error messages. */
  textFile: string;
};

/** Slugs (folder names) in a collection, sorted. */
export function listSlugs(collection: string): string[] {
  const dir = path.join(CONTENT_DIR, collection);
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => {
      if (!SLUG_RE.test(d.name)) {
        throw new ContentError(
          `content/${collection}/${d.name}: folder name must be a kebab-case slug`,
        );
      }
      return d.name;
    })
    .sort();
}

/**
 * Loads every entry of a collection for one locale. Text comes from
 * `<locale>.json` when it exists, otherwise from the English file.
 */
export function loadCollection<E extends z.ZodType, T extends z.ZodType>(
  collection: string,
  entrySchema: E,
  textSchema: T,
  locale: Locale = DEFAULT_LOCALE,
): LoadedEntry<z.infer<E>, z.infer<T>>[] {
  return listSlugs(collection).map((slug) => {
    const dir = path.join(CONTENT_DIR, collection, slug);
    const localized = path.join(dir, `${locale}.json`);
    const useLocalized = locale !== DEFAULT_LOCALE && fs.existsSync(localized);
    const textFile = useLocalized ? localized : path.join(dir, `${DEFAULT_LOCALE}.json`);
    return {
      slug,
      entry: parseFile(entrySchema, path.join(dir, "entry.json")),
      text: parseFile(textSchema, textFile),
      textLocale: useLocalized ? locale : DEFAULT_LOCALE,
      textFile,
    };
  });
}

/**
 * Memoizes a per-locale loader in production. In development every call
 * re-reads the files, so edits to content/ show up on a page refresh.
 */
export function cachedByLocale<V>(load: (locale: Locale) => V): (locale?: Locale) => V {
  const cache = new Map<Locale, V>();
  return (locale = DEFAULT_LOCALE) => {
    if (process.env.NODE_ENV !== "production") return load(locale);
    let value = cache.get(locale);
    if (value === undefined) {
      value = load(locale);
      cache.set(locale, value);
    }
    return value;
  };
}
