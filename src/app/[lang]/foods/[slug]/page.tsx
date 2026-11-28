import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import Link from "@/components/LocaleLink";
import SafetyPanels from "@/components/SafetyPanels";
import SourceList from "@/components/SourceList";
import VetDisclaimer from "@/components/VetDisclaimer";
import { getFood, getFoods } from "@/lib/foods";
import { capitalize, fmt } from "@/lib/i18n";
import { getI18n, localeAlternates } from "@/lib/i18n-server";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getFoods().map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const food = getFood(slug, locale);
  if (!food) return { title: t.foods.notFound };
  const verdict = t.common.verdict;
  return {
    title: capitalize(fmt(t.foods.detailTitle, { name: food.name.toLowerCase() })),
    description: fmt(t.foods.detailDescription, {
      name: food.name,
      dog: verdict[food.dog.verdict].toLowerCase(),
      cat: verdict[food.cat.verdict].toLowerCase(),
    }),
    ...localeAlternates(locale, `/foods/${slug}`),
  };
}

export default async function FoodPage({ params }: { params: Params }) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const food = getFood(slug, locale);
  if (!food) notFound();

  const name = food.name.toLowerCase();
  const verdict = t.common.verdict;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: [
      {
        "@type": "Question",
        name: capitalize(fmt(t.foods.faqDog, { name })),
        acceptedAnswer: {
          "@type": "Answer",
          text: `${verdict[food.dog.verdict]}. ${food.dog.note}`,
        },
      },
      {
        "@type": "Question",
        name: capitalize(fmt(t.foods.faqCat, { name })),
        acceptedAnswer: {
          "@type": "Answer",
          text: `${verdict[food.cat.verdict]}. ${food.cat.note}`,
        },
      },
    ],
  };

  const related = getFoods(locale)
    .filter((f) => f.slug !== food.slug && f.dog.verdict === food.dog.verdict)
    .slice(0, 4);

  return (
    <>
      <JsonLd data={[jsonLd]} />
      <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "46rem" }}>
        <Breadcrumbs
          items={[
            { label: t.common.home, href: "/" },
            { label: t.foods.breadcrumb, href: "/foods" },
            { label: food.name },
          ]}
        />
        <h1 className="mb-3">{capitalize(fmt(t.foods.detailTitle, { name }))}</h1>

        <SafetyPanels dog={food.dog} cat={food.cat} />

        {food.emergencyHref && (
          <p className="emergency-strip">
            <i className="bi bi-exclamation-triangle-fill me-2" aria-hidden="true"></i>
            {fmt(t.foods.emergency, { name })}{" "}
            <Link href={food.emergencyHref}>{t.foods.emergencyLink}</Link>
          </p>
        )}

        <p className="lead">{food.detail}</p>

        {food.symptoms.length > 0 && (
          <>
            <h2 className="h5 mt-4 mb-2">{t.foods.signs}</h2>
            <ul className="mb-4">
              {food.symptoms.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </>
        )}

        <p className="text-muted small mb-0">{t.foods.sources}</p>
        <SourceList sources={food.sources} />

        <VetDisclaimer poison />

        {related.length > 0 && (
          <>
            <h2 className="h6 text-uppercase text-muted mt-5 mb-2">{t.foods.more}</h2>
            <div className="d-flex flex-wrap gap-2">
              {related.map((f) => (
                <Link key={f.slug} href={`/foods/${f.slug}`} className="footer-chip">
                  {f.short ?? f.name}
                </Link>
              ))}
              <Link href="/foods" className="footer-chip">
                {t.foods.seeAll}
              </Link>
            </div>
          </>
        )}
      </section>
    </>
  );
}
