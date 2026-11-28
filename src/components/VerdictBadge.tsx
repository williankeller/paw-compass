"use client";

import type { Verdict } from "@/lib/verdict";
import { useI18n } from "./I18nProvider";

const ICON: Record<Verdict, string> = {
  safe: "bi-check-circle-fill",
  caution: "bi-exclamation-triangle-fill",
  danger: "bi-x-octagon-fill",
};

export default function VerdictBadge({
  verdict,
  size = "md",
}: {
  verdict: Verdict;
  size?: "md" | "lg";
}) {
  const { t } = useI18n();
  return (
    <span
      className={`verdict-badge verdict-badge--${verdict}${size === "lg" ? " verdict-badge--lg" : ""}`}
    >
      <i className={`bi ${ICON[verdict]} me-1`} aria-hidden="true"></i>
      {t.common.verdict[verdict]}
    </span>
  );
}
