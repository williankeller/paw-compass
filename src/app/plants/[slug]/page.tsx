import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import SafetyPanels from "@/components/SafetyPanels";
import VetDisclaimer from "@/components/VetDisclaimer";
import SourceList from "@/components/SourceList";
import { getPlant, getPlants } from "@/lib/plants";
import { VERDICT_LABEL } from "@/lib/verdict";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getPlants().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const plant = getPlant(slug);
  if (!plant) return { title: "Plant not found" };
  return {
    title: `Is ${plant.name.toLowerCase()} toxic to dogs or cats?`,
    description: `${plant.name} for dogs: ${VERDICT_LABEL[plant.dog.verdict].toLowerCase()}. For cats: ${VERDICT_LABEL[plant.cat.verdict].toLowerCase()}. Signs to watch for and what to do, checked against the ASPCA plant list.`,
    alternates: { canonical: `/plants/${slug}` },
  };
}

export default async function PlantPage({ params }: { params: Params }) {
  const { slug } = await params;
  const plant = getPlant(slug);
  if (!plant) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Is ${plant.name.toLowerCase()} toxic to dogs?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${VERDICT_LABEL[plant.dog.verdict]}. ${plant.dog.note}`,
        },
      },
      {
        "@type": "Question",
        name: `Is ${plant.name.toLowerCase()} toxic to cats?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${VERDICT_LABEL[plant.cat.verdict]}. ${plant.cat.note}`,
        },
      },
    ],
  };

  const related = getPlants()
    .filter((p) => p.slug !== plant.slug && p.dog.verdict === plant.dog.verdict)
    .slice(0, 4);

  return (
    <>
      <JsonLd data={[jsonLd]} />
      <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "46rem" }}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Plants", href: "/plants" },
            { label: plant.name },
          ]}
        />
        <h1 className="mb-1">Is {plant.name.toLowerCase()} toxic to dogs or cats?</h1>
        {plant.aka && <p className="text-muted mb-3">Also known as: {plant.aka}</p>}

        <SafetyPanels dog={plant.dog} cat={plant.cat} />

        <p className="lead">{plant.detail}</p>

        {plant.symptoms.length > 0 && (
          <>
            <h2 className="h5 mt-4 mb-2">Signs to watch for</h2>
            <ul className="mb-4">
              {plant.symptoms.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </>
        )}

        <p className="text-muted small mb-0">
          Sources: ASPCA toxic and non-toxic plant list, Pet Poison Helpline. Verdicts are
          conservative by design: where evidence is thin we choose the stricter rating.
        </p>
        <SourceList sources={plant.sources} />

        <VetDisclaimer poison />

        {related.length > 0 && (
          <>
            <h2 className="h6 text-uppercase text-muted mt-5 mb-2">More plants</h2>
            <div className="d-flex flex-wrap gap-2">
              {related.map((p) => (
                <Link key={p.slug} href={`/plants/${p.slug}`} className="footer-chip">
                  {p.name}
                </Link>
              ))}
              <Link href="/plants" className="footer-chip">
                See all plants
              </Link>
            </div>
          </>
        )}
      </section>
    </>
  );
}
