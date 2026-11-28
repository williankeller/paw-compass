"use client";

import { useMemo, useState } from "react";
import { CAT_FACTORS, DOG_FACTORS, dailyCalories } from "@/lib/portions";
import { LB_PER_KG } from "@/lib/chocolate";

export default function PortionCalculator() {
  const [species, setSpecies] = useState<"dog" | "cat">("dog");
  const [weight, setWeight] = useState(30);
  const [weightUnit, setWeightUnit] = useState<"lb" | "kg">("lb");
  const [factorSlug, setFactorSlug] = useState("neutered");
  const [kcalPerCup, setKcalPerCup] = useState<number | "">("");

  const factors = species === "dog" ? DOG_FACTORS : CAT_FACTORS;

  const result = useMemo(() => {
    const factor = factors.find((f) => f.slug === factorSlug) ?? factors[0];
    if (weight <= 0) return null;
    const kg = weightUnit === "lb" ? weight / LB_PER_KG : weight;
    const kcal = dailyCalories(kg, factor.factor);
    const cups = typeof kcalPerCup === "number" && kcalPerCup > 0 ? kcal / kcalPerCup : null;
    return { kcal, cups };
  }, [weight, weightUnit, factorSlug, kcalPerCup, factors]);

  return (
    <div className="tool-card">
      <div className="btn-group w-100 mb-3" role="group" aria-label="Pet species">
        <input
          type="radio"
          className="btn-check"
          name="portion-species"
          id="portion-dog"
          checked={species === "dog"}
          onChange={() => {
            setSpecies("dog");
            setFactorSlug("neutered");
          }}
        />
        <label className="btn btn-outline-purple" htmlFor="portion-dog">
          <span aria-hidden="true">🐶</span> Dog
        </label>
        <input
          type="radio"
          className="btn-check"
          name="portion-species"
          id="portion-cat"
          checked={species === "cat"}
          onChange={() => {
            setSpecies("cat");
            setFactorSlug("neutered");
          }}
        />
        <label className="btn btn-outline-purple" htmlFor="portion-cat">
          <span aria-hidden="true">🐱</span> Cat
        </label>
      </div>

      <div className="row g-3 mb-3">
        <div className="col-12 col-sm-6">
          <label className="form-label fw-semibold" htmlFor="portion-weight">
            Weight
          </label>
          <div className="input-group">
            <input
              id="portion-weight"
              type="number"
              min={1}
              className="form-control"
              value={weight}
              onChange={(e) => setWeight(Math.max(0, Number(e.target.value) || 0))}
            />
            <button
              type="button"
              className="btn btn-outline-purple"
              aria-label={`Switch to ${weightUnit === "lb" ? "kilograms" : "pounds"}`}
              onClick={() => {
                if (weightUnit === "lb") {
                  setWeightUnit("kg");
                  setWeight(Math.round((weight / LB_PER_KG) * 10) / 10);
                } else {
                  setWeightUnit("lb");
                  setWeight(Math.round(weight * LB_PER_KG));
                }
              }}
            >
              {weightUnit}
            </button>
          </div>
        </div>
        <div className="col-12 col-sm-6">
          <label className="form-label fw-semibold" htmlFor="portion-factor">
            Life stage & activity
          </label>
          <select
            id="portion-factor"
            className="form-select"
            value={factorSlug}
            onChange={(e) => setFactorSlug(e.target.value)}
          >
            {factors.map((f) => (
              <option key={f.slug} value={f.slug}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label className="form-label fw-semibold" htmlFor="portion-kcal">
          Food calories per cup{" "}
          <span className="text-muted fw-normal">(optional, from the bag)</span>
        </label>
        <input
          id="portion-kcal"
          type="number"
          min={0}
          className="form-control"
          placeholder="e.g. 380"
          value={kcalPerCup}
          onChange={(e) =>
            setKcalPerCup(e.target.value === "" ? "" : Math.max(0, Number(e.target.value) || 0))
          }
        />
        <div className="form-text">
          Printed on the bag as kcal/cup, often near the feeding table.
        </div>
      </div>

      {result && (
        <div className="age-calc__result" role="status">
          <div className="age-calc__number">
            {Math.round(result.kcal)}
            <span className="age-calc__unit">kcal per day</span>
          </div>
          {result.cups != null && (
            <p className="mb-0 text-muted">
              About <strong className="text-body">{result.cups.toFixed(1)} cups</strong> of your
              food per day, split across meals.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
