"use client";

import { useMemo, useState } from "react";
import {
  DOG_SIZES,
  type DogSize,
  LIFE_STAGE_LABEL,
  catLifeStage,
  catToHumanYears,
  dogLifeStage,
  dogToHumanYears,
} from "@/lib/pet-age";

export default function PetAgeCalculator() {
  const [species, setSpecies] = useState<"dog" | "cat">("dog");
  const [size, setSize] = useState<DogSize>("medium");
  const [years, setYears] = useState(3);
  const [months, setMonths] = useState(0);

  const ageYears = years + months / 12;

  const result = useMemo(() => {
    if (ageYears <= 0) return null;
    if (species === "dog") {
      return {
        human: dogToHumanYears(ageYears, size),
        stage: LIFE_STAGE_LABEL[dogLifeStage(ageYears, size)],
      };
    }
    return {
      human: catToHumanYears(ageYears),
      stage: LIFE_STAGE_LABEL[catLifeStage(ageYears)],
    };
  }, [species, size, ageYears]);

  return (
    <div className="age-calc">
      <div className="btn-group w-100 mb-3" role="group" aria-label="Pet species">
        <input
          type="radio"
          className="btn-check"
          name="species"
          id="age-dog"
          checked={species === "dog"}
          onChange={() => setSpecies("dog")}
        />
        <label className="btn btn-outline-purple" htmlFor="age-dog">
          <span aria-hidden="true">🐶</span> Dog
        </label>
        <input
          type="radio"
          className="btn-check"
          name="species"
          id="age-cat"
          checked={species === "cat"}
          onChange={() => setSpecies("cat")}
        />
        <label className="btn btn-outline-purple" htmlFor="age-cat">
          <span aria-hidden="true">🐱</span> Cat
        </label>
      </div>

      {species === "dog" && (
        <div className="mb-3">
          <label className="form-label fw-semibold">Size</label>
          <div className="d-flex flex-wrap gap-2">
            {DOG_SIZES.map((s) => (
              <span key={s.slug}>
                <input
                  type="radio"
                  className="btn-check"
                  name="dog-size"
                  id={`size-${s.slug}`}
                  checked={size === s.slug}
                  onChange={() => setSize(s.slug)}
                />
                <label className="btn btn-sm btn-outline-purple" htmlFor={`size-${s.slug}`}>
                  {s.label} <span className="text-nowrap opacity-75">({s.hint})</span>
                </label>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="row g-3 mb-4">
        <div className="col-6">
          <label className="form-label fw-semibold" htmlFor="age-years">
            Years
          </label>
          <input
            id="age-years"
            type="number"
            min={0}
            max={30}
            className="form-control"
            value={years}
            onChange={(e) => setYears(Math.max(0, Math.min(30, Number(e.target.value) || 0)))}
          />
        </div>
        <div className="col-6">
          <label className="form-label fw-semibold" htmlFor="age-months">
            Months
          </label>
          <input
            id="age-months"
            type="number"
            min={0}
            max={11}
            className="form-control"
            value={months}
            onChange={(e) => setMonths(Math.max(0, Math.min(11, Number(e.target.value) || 0)))}
          />
        </div>
      </div>

      {result && (
        <div className="age-calc__result" role="status">
          <div className="age-calc__number">
            {Math.round(result.human)}
            <span className="age-calc__unit">human years</span>
          </div>
          <p className="mb-0 text-muted">
            Life stage: <strong className="text-body">{result.stage}</strong>
          </p>
        </div>
      )}
    </div>
  );
}
