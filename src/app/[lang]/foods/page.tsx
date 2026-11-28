import type { Metadata } from "next";
import SafetyFinder from "@/components/SafetyFinder";
import VetDisclaimer from "@/components/VetDisclaimer";
import { foodsByRisk } from "@/lib/foods";
import { getI18n, localeAlternates } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.foods.metaTitle,
    description: t.foods.metaDescription,
    ...localeAlternates(locale, "/foods"),
  };
}

export default async function FoodsPage() {
  const { locale, t } = await getI18n();
  return (
    <section className="container mt-4 mt-sm-5 mb-5">
      <h1 className="mb-2">{t.foods.title}</h1>
      <p className="text-muted mb-4" style={{ maxWidth: "42rem" }}>
        {t.foods.lead}
      </p>
      <SafetyFinder
        items={foodsByRisk(locale)}
        hrefBase="/foods"
        placeholder={t.foods.placeholder}
      />
      <VetDisclaimer poison />
    </section>
  );
}
