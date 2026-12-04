"use client";

import { useMemo, useState } from "react";
import { LB_PER_KG } from "@/lib/chocolate";
import { fmt } from "@/lib/i18n";
import { CAT_FACTORS, DOG_FACTORS, dailyCalories } from "@/lib/portions";
import { useI18n } from "./I18nProvider";

export default function PortionCalculator() {
  const { locale, t } = useI18n();
  const p = t.portions;
  // US food bags print kcal per cup; most other markets (Brazil included)
  // print kcal per kg, so outside English we work in kg and grams.
  const metric = locale !== "en";
  const [species, setSpecies] = useState<"dog" | "cat">("dog");
  const [weight, setWeight] = useState(metric ? 14 : 30);
  const [weightUnit, setWeightUnit] = useState<"lb" | "kg">(metric ? "kg" : "lb");
  const [factorSlug, setFactorSlug] = useState("neutered");
  const [foodKcal, setFoodKcal] = useState<number | "">("");

  const factors = species === "dog" ? DOG_FACTORS : CAT_FACTORS;
  const factorLabels: Record<string, string> = p.factors[species];
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

  const result = useMemo(() => {
    const factor = factors.find((f) => f.slug === factorSlug) ?? factors[0];
    if (weight <= 0) return null;
    const kg = weightUnit === "lb" ? weight / LB_PER_KG : weight;
    const kcal = dailyCalories(kg, factor.factor);
    const amount =
      typeof foodKcal === "number" && foodKcal > 0
        ? metric
          ? kcal / (foodKcal / 1000) // grams per day
          : kcal / foodKcal // cups per day
        : null;
    return { kcal, amount };
  }, [weight, weightUnit, factorSlug, foodKcal, factors, metric]);

  return (
    <div className="tool-card">
      <div className="btn-group w-100 mb-3" role="group" aria-label={t.petAge.speciesLabel}>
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
          <span aria-hidden="true">🐶</span> {t.petAge.dog}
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
          <span aria-hidden="true">🐱</span> {t.petAge.cat}
        </label>
      </div>

      <div className="row g-3 mb-3">
        <div className="col-12 col-sm-6">
          <label className="form-label fw-semibold" htmlFor="portion-weight">
            {p.weight}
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
              aria-label={fmt(t.chocolate.switchTo, {
                unit: t.chocolate.units[weightUnit === "lb" ? "kg" : "lb"],
              })}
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
            {p.lifeStage}
          </label>
          <select
            id="portion-factor"
            className="form-select"
            value={factorSlug}
            onChange={(e) => setFactorSlug(e.target.value)}
          >
            {factors.map((f) => (
              <option key={f.slug} value={f.slug}>
                {factorLabels[f.slug]}
              </option>
            ))}
          </select>
          {factorSlug === "loss" && <div className="form-text">{p.lossHint}</div>}
        </div>
      </div>

      <div className="mb-4">
        <label className="form-label fw-semibold" htmlFor="portion-kcal">
          {metric ? p.kcalPerKg : p.kcalPerCup}{" "}
          <span className="text-muted fw-normal">{p.optional}</span>
        </label>
        <input
          id="portion-kcal"
          type="number"
          min={0}
          className="form-control"
          placeholder={metric ? p.kgPlaceholder : p.cupPlaceholder}
          value={foodKcal}
          onChange={(e) =>
            setFoodKcal(e.target.value === "" ? "" : Math.max(0, Number(e.target.value) || 0))
          }
        />
        <div className="form-text">{metric ? p.kgHint : p.cupHint}</div>
      </div>

      {result && (
        <div className="age-calc__result" role="status">
          <div className="age-calc__number">
            {Math.round(result.kcal)}
            <span className="age-calc__unit">{p.kcalPerDay}</span>
          </div>
          {result.amount != null && (
            <p className="mb-0 text-muted">
              {fmt(p.cupsResult, {
                amount: metric
                  ? fmt(p.grams, { n: Math.round(result.amount) })
                  : fmt(p.cups, { n: number.format(result.amount) }),
              })}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
