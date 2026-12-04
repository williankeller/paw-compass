import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import PetAgeCalculator from "@/components/PetAgeCalculator";
import ToolSources from "@/components/ToolSources";
import VetDisclaimer from "@/components/VetDisclaimer";
import { getI18n, localeAlternates } from "@/lib/i18n-server";
import { PET_AGE_SOURCES } from "@/lib/pet-age";
import { rich } from "@/lib/rich";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.petAgeTool.metaTitle,
    description: t.petAgeTool.metaDescription,
    ...localeAlternates(locale, "/tools/pet-age-calculator"),
  };
}

export default async function PetAgeCalculatorPage() {
  const { t } = await getI18n();
  const p = t.petAgeTool;
  return (
    <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "42rem" }}>
      <h1 className="mb-2">{p.title}</h1>
      <p className="text-muted mb-4">{p.lead}</p>

      <PetAgeCalculator />

      <h2 className="h5 mt-5 mb-2">{p.howTitle}</h2>
      <p className="text-body-secondary">{p.how}</p>
      <p className="text-body-secondary mb-0">
        {rich(p.track, { link: <Link href="/my-pets">{p.trackLink}</Link> })}
      </p>

      <ToolSources sources={PET_AGE_SOURCES} reviewed="2026-12-03" />

      <VetDisclaimer />
    </section>
  );
}
