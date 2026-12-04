import type { Metadata } from "next";
import PortionCalculator from "@/components/PortionCalculator";
import ToolSources from "@/components/ToolSources";
import VetDisclaimer from "@/components/VetDisclaimer";
import { getI18n, localeAlternates } from "@/lib/i18n-server";
import { PORTION_SOURCES } from "@/lib/portions";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.portionsTool.metaTitle,
    description: t.portionsTool.metaDescription,
    ...localeAlternates(locale, "/tools/food-portion-calculator"),
  };
}

export default async function PortionCalculatorPage() {
  const { t } = await getI18n();
  const p = t.portionsTool;
  return (
    <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "42rem" }}>
      <h1 className="mb-2">{p.title}</h1>
      <p className="text-muted mb-4">{p.lead}</p>

      <PortionCalculator />

      <h2 className="h5 mt-5 mb-2">{p.howTitle}</h2>
      <p className="text-body-secondary">{p.how1}</p>
      <p className="text-body-secondary mb-0">{p.how2}</p>

      <ToolSources sources={PORTION_SOURCES} reviewed="2026-12-03" />

      <VetDisclaimer />
    </section>
  );
}
