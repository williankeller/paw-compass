import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import SafetyFinder from "@/components/SafetyFinder";
import VetDisclaimer from "@/components/VetDisclaimer";
import { getI18n, localeAlternates } from "@/lib/i18n-server";
import { plantsByRisk } from "@/lib/plants";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.plants.metaTitle,
    description: t.plants.metaDescription,
    ...localeAlternates(locale, "/plants"),
  };
}

export default async function PlantsPage() {
  const { locale, t } = await getI18n();
  return (
    <section className="container mt-4 mt-sm-5 mb-5">
      <h1 className="mb-2">{t.plants.title}</h1>
      <p className="text-muted mb-3" style={{ maxWidth: "42rem" }}>
        {t.plants.lead}
      </p>
      <p className="plant-lily-warning mb-4">
        <i className="bi bi-exclamation-triangle-fill me-2" aria-hidden="true"></i>
        {t.plants.lilyBefore}
        <Link href="/plants/lilies">{t.plants.lilyLink}</Link>
        {t.plants.lilyAfter}
      </p>
      <SafetyFinder
        items={plantsByRisk(locale)}
        hrefBase="/plants"
        placeholder={t.plants.placeholder}
      />
      <VetDisclaimer poison />
    </section>
  );
}
