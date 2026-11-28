// Interface text checks: every locale in content/ui/ must have exactly the
// same keys as English, the same {placeholders}, and the same list lengths,
// so a missing or broken translation fails CI instead of the page.

import { describe, expect, it } from "vitest";
import en from "../content/ui/en.json";
import ptBR from "../content/ui/pt-BR.json";

const DASHES = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`);
// UTF-8 text decoded as Windows-1252 ("são" saved as "sÃ£o", "…" as "â€¦").
const MOJIBAKE = /[\u00c2\u00c3][\u0080-\u00bf\u2018-\u203a\u0152-\u0178]|\u00e2\u20ac/;

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/** Flattens to { "a.b[0].c": value }. */
function flatten(value: Json, prefix = ""): Record<string, Json> {
  if (Array.isArray(value)) {
    return Object.assign(
      { [`${prefix}.length`]: value.length },
      ...value.map((v, i) => flatten(v, `${prefix}[${i}]`)),
    );
  }
  if (value && typeof value === "object") {
    return Object.assign(
      {},
      ...Object.entries(value).map(([k, v]) => flatten(v, prefix ? `${prefix}.${k}` : k)),
    );
  }
  return { [prefix]: value };
}

const placeholders = (text: Json) =>
  typeof text === "string" ? [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort() : [];

const english = flatten(en as Json);

describe.each([["pt-BR", ptBR]])("content/ui/%s.json", (_, messages) => {
  const translated = flatten(messages as Json);

  it("has exactly the English keys", () => {
    expect(Object.keys(translated).sort()).toEqual(Object.keys(english).sort());
  });

  it("keeps every {placeholder}", () => {
    const broken = Object.keys(english).filter(
      (key) => placeholders(english[key]).join() !== placeholders(translated[key]).join(),
    );
    expect(broken).toEqual([]);
  });

  it("has no broken encoding (mojibake)", () => {
    const offenders = Object.entries(translated).filter(
      ([, v]) => typeof v === "string" && MOJIBAKE.test(v),
    );
    expect(offenders.map(([k]) => k)).toEqual([]);
  });

  it("has no em or en dashes", () => {
    const offenders = Object.entries(translated).filter(
      ([, v]) => typeof v === "string" && DASHES.test(v),
    );
    expect(offenders.map(([k]) => k)).toEqual([]);
  });
});

it("English has no em or en dashes", () => {
  const offenders = Object.entries(english).filter(
    ([, v]) => typeof v === "string" && DASHES.test(v),
  );
  expect(offenders.map(([k]) => k)).toEqual([]);
});
