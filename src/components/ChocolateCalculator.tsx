"use client";

import { useMemo, useState } from "react";
import {
  CHOCOLATE_TYPES,
  G_PER_OZ,
  LB_PER_KG,
  RISK_INFO,
  riskLevel,
  theobromineDose,
} from "@/lib/chocolate";
import TelevetCta from "./TelevetCta";

export default function ChocolateCalculator() {
  const [weight, setWeight] = useState(30);
  const [weightUnit, setWeightUnit] = useState<"lb" | "kg">("lb");
  const [amount, setAmount] = useState(2);
  const [amountUnit, setAmountUnit] = useState<"oz" | "g">("oz");
  const [typeSlug, setTypeSlug] = useState("milk");

  const result = useMemo(() => {
    const type = CHOCOLATE_TYPES.find((t) => t.slug === typeSlug);
    if (!type || weight <= 0 || amount <= 0) return null;
    const kg = weightUnit === "lb" ? weight / LB_PER_KG : weight;
    const oz = amountUnit === "g" ? amount / G_PER_OZ : amount;
    const dose = theobromineDose(kg, oz, type);
    const level = riskLevel(dose);
    return { dose, level, info: RISK_INFO[level] };
  }, [weight, weightUnit, amount, amountUnit, typeSlug]);

  return (
    <div className="tool-card">
      <div className="row g-3 mb-3">
        <div className="col-12 col-sm-6">
          <label className="form-label fw-semibold" htmlFor="choc-weight">
            Dog&apos;s weight
          </label>
          <div className="input-group">
            <input
              id="choc-weight"
              type="number"
              min={1}
              max={weightUnit === "lb" ? 300 : 140}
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
          <label className="form-label fw-semibold" htmlFor="choc-amount">
            Amount eaten (your best guess)
          </label>
          <div className="input-group">
            <input
              id="choc-amount"
              type="number"
              min={0}
              step={0.5}
              className="form-control"
              value={amount}
              onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
            />
            <button
              type="button"
              className="btn btn-outline-purple"
              aria-label={`Switch to ${amountUnit === "oz" ? "grams" : "ounces"}`}
              onClick={() => {
                if (amountUnit === "oz") {
                  setAmountUnit("g");
                  setAmount(Math.round(amount * G_PER_OZ));
                } else {
                  setAmountUnit("oz");
                  setAmount(Math.round((amount / G_PER_OZ) * 10) / 10);
                }
              }}
            >
              {amountUnit}
            </button>
          </div>
          <div className="form-text">A standard chocolate bar is about 1.5 oz (43 g).</div>
        </div>
      </div>

      <div className="mb-4">
        <label className="form-label fw-semibold" htmlFor="choc-type">
          Type of chocolate
        </label>
        <select
          id="choc-type"
          className="form-select"
          value={typeSlug}
          onChange={(e) => setTypeSlug(e.target.value)}
        >
          {CHOCOLATE_TYPES.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.label}
            </option>
          ))}
        </select>
        <div className="form-text">
          Not sure? Pick the darker option: the estimate should err on the safe side.
        </div>
      </div>

      {result && (
        <>
          <div className={`risk-result risk-result--${result.info.tone}`} role="status">
            <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-2">
              <strong className="risk-result__label">{result.info.label}</strong>
              <span className="risk-result__dose">
                ~{result.dose < 1 ? result.dose.toFixed(2) : Math.round(result.dose)} mg/kg
                theobromine
              </span>
            </div>
            <p className="mb-0">{result.info.advice}</p>
          </div>
          <div className="mt-3">
            <TelevetCta
              variant={result.level === "minimal" || result.level === "mild" ? "offer" : "urgent"}
            />
          </div>
        </>
      )}
    </div>
  );
}
