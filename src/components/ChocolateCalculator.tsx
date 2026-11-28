"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  CHOCOLATE_TYPES,
  G_PER_OZ,
  LB_PER_KG,
  RISK_TONE,
  riskLevel,
  theobromineDose,
} from "@/lib/chocolate";
import { fmt } from "@/lib/i18n";
import { useI18n } from "./I18nProvider";

/**
 * The next-step blocks are Server Components (they read hotlines and
 * translations on the server), so the page passes both in and this picks one.
 */
export default function ChocolateCalculator({
  offerCta,
  urgentCta,
}: {
  offerCta: ReactNode;
  urgentCta: ReactNode;
}) {
  const { locale, t } = useI18n();
  const c = t.chocolate;
  const metric = locale !== "en";
  const [weight, setWeight] = useState(metric ? 14 : 30);
  const [weightUnit, setWeightUnit] = useState<"lb" | "kg">(metric ? "kg" : "lb");
  const [amount, setAmount] = useState(metric ? 50 : 2);
  const [amountUnit, setAmountUnit] = useState<"oz" | "g">(metric ? "g" : "oz");
  const [typeSlug, setTypeSlug] = useState("milk");

  const result = useMemo(() => {
    const type = CHOCOLATE_TYPES.find((ct) => ct.slug === typeSlug);
    if (!type || weight <= 0 || amount <= 0) return null;
    const kg = weightUnit === "lb" ? weight / LB_PER_KG : weight;
    const oz = amountUnit === "g" ? amount / G_PER_OZ : amount;
    const dose = theobromineDose(kg, oz, type);
    const level = riskLevel(dose);
    return { dose, level };
  }, [weight, weightUnit, amount, amountUnit, typeSlug]);

  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });

  return (
    <div className="tool-card">
      <div className="row g-3 mb-3">
        <div className="col-12 col-sm-6">
          <label className="form-label fw-semibold" htmlFor="choc-weight">
            {c.weight}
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
              aria-label={fmt(c.switchTo, { unit: c.units[weightUnit === "lb" ? "kg" : "lb"] })}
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
            {c.amount}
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
              aria-label={fmt(c.switchTo, { unit: c.units[amountUnit === "oz" ? "g" : "oz"] })}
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
          <div className="form-text">{c.barHint}</div>
        </div>
      </div>

      <div className="mb-4">
        <label className="form-label fw-semibold" htmlFor="choc-type">
          {c.type}
        </label>
        <select
          id="choc-type"
          className="form-select"
          value={typeSlug}
          onChange={(e) => setTypeSlug(e.target.value)}
        >
          {CHOCOLATE_TYPES.map((ct) => (
            <option key={ct.slug} value={ct.slug}>
              {c.types[ct.slug]}
            </option>
          ))}
        </select>
        <div className="form-text">{c.typeHint}</div>
      </div>

      {result && (
        <>
          <div className={`risk-result risk-result--${RISK_TONE[result.level]}`} role="status">
            <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-2">
              <strong className="risk-result__label">{c.risk[result.level].label}</strong>
              <span className="risk-result__dose">
                {fmt(c.dose, {
                  dose: number.format(result.dose < 1 ? result.dose : Math.round(result.dose)),
                })}
              </span>
            </div>
            <p className="mb-0">{c.risk[result.level].advice}</p>
          </div>
          <div className="mt-3">
            {result.level === "minimal" || result.level === "mild" ? offerCta : urgentCta}
          </div>
        </>
      )}
    </div>
  );
}
