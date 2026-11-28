import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import SafetyPanels from "@/components/SafetyPanels";
import VetDisclaimer from "@/components/VetDisclaimer";
import SourceList from "@/components/SourceList";
import { getFood, getFoods } from "@/lib/foods";
import { VERDICT_LABEL } from "@/lib/verdict";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getFoods().map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const food = getFood(slug);
  if (!food) return { title: "Food not found" };
  return {
    title: `Can dogs eat ${food.name.toLowerCase()}? And cats?`,
    description: `${food.name} for dogs: ${VERDICT_LABEL[food.dog.verdict].toLowerCase()}. For cats: ${VERDICT_LABEL[food.cat.verdict].toLowerCase()}. Signs to watch for and what to do, checked against veterinary sources.`,
    alternates: { canonical: `/foods/${slug}` },
  };
}

export default async function FoodPage({ params }: { params: Params }) {
  const { slug } = await params;
  const food = getFood(slug);
  if (!food) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Can dogs eat ${food.name.toLowerCase()}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${VERDICT_LABEL[food.dog.verdict]}. ${food.dog.note}`,
        },
      },
      {
        "@type": "Question",
        name: `Can cats eat ${food.name.toLowerCase()}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${VERDICT_LABEL[food.cat.verdict]}. ${food.cat.note}`,
        },
      },
    ],
  };

  const related = getFoods()
    .filter((f) => f.slug !== food.slug && f.dog.verdict === food.dog.verdict)
    .slice(0, 4);

  return (
    <>
      <JsonLd data={[jsonLd]} />
      <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "46rem" }}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Can my pet eat that?", href: "/foods" },
            { label: food.name },
          ]}
        />
        <h1 className="mb-3">Can dogs eat {food.name.toLowerCase()}? And cats?</h1>

        <SafetyPanels dog={food.dog} cat={food.cat} />

        {food.emergencyHref && (
          <p className="emergency-strip">
            <i className="bi bi-exclamation-triangle-fill me-2" aria-hidden="true"></i>
            Did your pet just eat {food.name.toLowerCase()}?{" "}
            <Link href={food.emergencyHref}>See exactly what to do now.</Link>
          </p>
        )}

        <p className="lead">{food.detail}</p>

        {food.symptoms.length > 0 && (
          <>
            <h2 className="h5 mt-4 mb-2">Signs to watch for</h2>
            <ul className="mb-4">
              {food.symptoms.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </>
        )}

        <p className="text-muted small mb-0">
          Sources: ASPCA Animal Poison Control people-foods guidance, Merck Veterinary Manual, Pet
          Poison Helpline. Verdicts are conservative by design: where evidence is thin we choose the
          stricter rating.
        </p>
        <SourceList sources={food.sources} />

        <VetDisclaimer poison />

        {related.length > 0 && (
          <>
            <h2 className="h6 text-uppercase text-muted mt-5 mb-2">More foods</h2>
            <div className="d-flex flex-wrap gap-2">
              {related.map((f) => (
                <Link key={f.slug} href={`/foods/${f.slug}`} className="footer-chip">
                  {f.short ?? f.name}
                </Link>
              ))}
              <Link href="/foods" className="footer-chip">
                See all foods
              </Link>
            </div>
          </>
        )}
      </section>
    </>
  );
}
