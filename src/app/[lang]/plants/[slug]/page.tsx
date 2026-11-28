import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import Link from "@/components/LocaleLink";
import SafetyPanels from "@/components/SafetyPanels";
import SourceList from "@/components/SourceList";
import VetDisclaimer from "@/components/VetDisclaimer";
import { capitalize, fmt } from "@/lib/i18n";
import { getI18n, localeAlternates } from "@/lib/i18n-server";
import { getPlant, getPlants } from "@/lib/plants";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getPlants().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const plant = getPlant(slug, locale);
  if (!plant) return { title: t.plants.notFound };
  const verdict = t.common.verdict;
  return {
    title: capitalize(fmt(t.plants.detailTitle, { name: plant.name.toLowerCase() })),
    description: fmt(t.plants.detailDescription, {
      name: plant.name,
      dog: verdict[plant.dog.verdict].toLowerCase(),
      cat: verdict[plant.cat.verdict].toLowerCase(),
    }),
    ...localeAlternates(locale, `/plants/${slug}`),
  };
}

export default async function PlantPage({ params }: { params: Params }) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const plant = getPlant(slug, locale);
  if (!plant) notFound();

  const name = plant.name.toLowerCase();
  const verdict = t.common.verdict;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: [
      {
        "@type": "Question",
        name: capitalize(fmt(t.plants.faqDog, { name })),
        acceptedAnswer: {
          "@type": "Answer",
          text: `${verdict[plant.dog.verdict]}. ${plant.dog.note}`,
        },
      },
      {
        "@type": "Question",
        name: capitalize(fmt(t.plants.faqCat, { name })),
        acceptedAnswer: {
          "@type": "Answer",
          text: `${verdict[plant.cat.verdict]}. ${plant.cat.note}`,
        },
      },
    ],
  };

  const related = getPlants(locale)
    .filter((p) => p.slug !== plant.slug && p.dog.verdict === plant.dog.verdict)
    .slice(0, 4);

  return (
    <>
      <JsonLd data={[jsonLd]} />
      <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "46rem" }}>
        <Breadcrumbs
          items={[
            { label: t.common.home, href: "/" },
            { label: t.nav.plants, href: "/plants" },
            { label: plant.name },
          ]}
        />
        <h1 className="mb-1">{capitalize(fmt(t.plants.detailTitle, { name }))}</h1>
        {plant.aka && (
          <p className="text-muted mb-3">{fmt(t.plants.alsoCalled, { aka: plant.aka })}</p>
        )}

        <SafetyPanels dog={plant.dog} cat={plant.cat} />

        <p className="lead">{plant.detail}</p>

        {plant.symptoms.length > 0 && (
          <>
            <h2 className="h5 mt-4 mb-2">{t.plants.signs}</h2>
            <ul className="mb-4">
              {plant.symptoms.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </>
        )}

        <p className="text-muted small mb-0">{t.plants.sources}</p>
        <SourceList sources={plant.sources} />

        <VetDisclaimer poison />

        {related.length > 0 && (
          <>
            <h2 className="h6 text-uppercase text-muted mt-5 mb-2">{t.plants.more}</h2>
            <div className="d-flex flex-wrap gap-2">
              {related.map((p) => (
                <Link key={p.slug} href={`/plants/${p.slug}`} className="footer-chip">
                  {p.name}
                </Link>
              ))}
              <Link href="/plants" className="footer-chip">
                {t.plants.seeAll}
              </Link>
            </div>
          </>
        )}
      </section>
    </>
  );
}
