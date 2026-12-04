import type { Metadata } from "next";
import VaccineTimeline from "@/components/VaccineTimeline";
import ToolSources from "@/components/ToolSources";
import VetDisclaimer from "@/components/VetDisclaimer";
import { getI18n, localeAlternates } from "@/lib/i18n-server";
import { VACCINE_SOURCES } from "@/lib/vaccines";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.vaccinesTool.metaTitle,
    description: t.vaccinesTool.metaDescription,
    ...localeAlternates(locale, "/tools/vaccine-timeline"),
  };
}

export default async function VaccineTimelinePage() {
  const { t } = await getI18n();
  const v = t.vaccinesTool;
  return (
    <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "42rem" }}>
      <h1 className="mb-2">{v.title}</h1>
      <p className="text-muted mb-4">{v.lead}</p>

      <VaccineTimeline />

      <h2 className="h5 mt-5 mb-2">{v.shortTitle}</h2>
      <p className="text-body-secondary">{v.short1}</p>
      <p className="text-body-secondary mb-0">{v.short2}</p>

      <ToolSources sources={VACCINE_SOURCES} reviewed="2026-12-03" />

      <VetDisclaimer />
    </section>
  );
}
