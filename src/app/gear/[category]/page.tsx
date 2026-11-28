import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import GearArt from "@/components/GearArt";
import JsonLd from "@/components/JsonLd";
import { MERCHANT_LABEL, SPECIES_LABEL, getGearCategories, getGearCategory } from "@/lib/gear";

type Params = Promise<{ category: string }>;

export function generateStaticParams() {
  return getGearCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category } = await params;
  const cat = getGearCategory(category);
  if (!cat) return { title: "Gear category not found" };
  return {
    title: `${cat.title}: what to get and why`,
    description: cat.intro,
    alternates: { canonical: `/gear/${cat.slug}` },
  };
}

export default async function GearCategoryPage({ params }: { params: Params }) {
  const { category } = await params;
  const cat = getGearCategory(category);
  if (!cat) notFound();

  const others = getGearCategories().filter((c) => c.slug !== cat.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: cat.title,
    itemListElement: cat.picks.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
    })),
  };

  return (
    <>
      <JsonLd data={[jsonLd]} />
      <section className="container mt-4 mt-sm-5 mb-5">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Gear picks", href: "/gear" },
            { label: cat.title },
          ]}
        />
        <h1 className="mb-2">
          <i className={`bi ${cat.icon} text-${cat.color} me-2`} aria-hidden="true"></i>
          {cat.title}
        </h1>
        <p className="text-muted mb-4" style={{ maxWidth: "42rem" }}>
          {cat.intro}
        </p>

        <div className="row g-3">
          {cat.picks.map((pick) => (
            <div className="col-12 col-sm-6 col-lg-4 d-flex" key={pick.id}>
              <div className="gear-card">
                <span className={`gear-card__watermark text-${cat.color}`} aria-hidden="true">
                  <GearArt id={pick.id} fallbackIcon={pick.icon} />
                </span>
                <div className="gear-card__body">
                  <span className="gear-card__name">{pick.name}</span>
                  <span className="gear-card__why">{pick.why}</span>
                  <div className="gear-card__meta">
                    <span className="gear-card__species">{SPECIES_LABEL[pick.species]}</span>
                    {pick.relatedHref && pick.relatedLabel && (
                      <Link href={pick.relatedHref} className="gear-card__related">
                        {pick.relatedLabel}
                      </Link>
                    )}
                  </div>
                  {pick.buy && pick.buy.length > 0 && (
                    <div className="gear-card__buy">
                      {pick.buy.map((b) => (
                        <a
                          key={b.merchant}
                          href={b.url}
                          className="btn btn-sm btn-outline-purple"
                          target="_blank"
                          rel="nofollow sponsored noopener"
                        >
                          {MERCHANT_LABEL[b.merchant]}
                          <i className="bi bi-box-arrow-up-right ms-1" aria-hidden="true"></i>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="gear-note mt-4" style={{ maxWidth: "42rem" }}>
          <i className="bi bi-info-circle me-2" aria-hidden="true"></i>
          These are category picks, not brand endorsements. Nothing here is a paid link. As we vet
          specific products we will add where to buy them, and mark any paid links clearly.
        </p>

        <h2 className="h6 text-uppercase text-muted mt-5 mb-2">More gear</h2>
        <div className="d-flex flex-wrap gap-2">
          {others.map((c) => (
            <Link key={c.slug} href={`/gear/${c.slug}`} className="footer-chip">
              {c.title}
            </Link>
          ))}
          <Link href="/guides" className="footer-chip">
            All guides & tools
          </Link>
        </div>
      </section>
    </>
  );
}
