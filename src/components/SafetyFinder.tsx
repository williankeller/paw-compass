"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Verdict } from "@/lib/verdict";
import VerdictBadge from "./VerdictBadge";

export type SafetyItem = {
  slug: string;
  name: string;
  short?: string;
  aka?: string;
  dog: { verdict: Verdict };
  cat: { verdict: Verdict };
};

/** Searchable index used by both the foods and plants lookups. */
export default function SafetyFinder({
  items,
  hrefBase,
  placeholder,
}: {
  items: SafetyItem[];
  hrefBase: string;
  placeholder: string;
}) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return items;
    return items.filter(
      (f) => f.name.toLowerCase().includes(needle) || (f.aka ?? "").toLowerCase().includes(needle),
    );
  }, [q, items]);

  return (
    <>
      <div className="mb-4">
        <label className="visually-hidden" htmlFor="safety-search">
          Search
        </label>
        <input
          id="safety-search"
          type="search"
          className="form-control form-control-lg"
          placeholder={placeholder}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted">
          We have not covered that one yet. When in doubt, keep it away from your pet and ask your
          vet.
        </p>
      ) : (
        <div className="row g-3">
          {filtered.map((f) => (
            <div className="col-12 col-sm-6 col-lg-4" key={f.slug}>
              <Link href={`${hrefBase}/${f.slug}`} className="food-card">
                <span className="food-card__name">{f.short ?? f.name}</span>
                <span className="food-card__verdicts">
                  <span className="food-card__species" aria-label="Dogs">
                    <span aria-hidden="true">🐶</span>
                    <VerdictBadge verdict={f.dog.verdict} />
                  </span>
                  <span className="food-card__species" aria-label="Cats">
                    <span aria-hidden="true">🐱</span>
                    <VerdictBadge verdict={f.cat.verdict} />
                  </span>
                </span>
              </Link>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
