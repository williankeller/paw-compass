import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import GearArt from "@/components/GearArt";
import JsonLd from "@/components/JsonLd";
import { getGearCategories, getGearCategory } from "@/lib/gear";
import { fmt } from "@/lib/i18n";
import { getI18n, localeAlternates } from "@/lib/i18n-server";

type Params = Promise<{ category: string }>;

export function generateStaticParams() {
  return getGearCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category } = await params;
  const { locale, t } = await getI18n();
  const cat = getGearCategory(category, locale);
  if (!cat) return { title: t.gear.categoryNotFound };
  return {
    title: fmt(t.gear.categoryTitle, { title: cat.title }),
    description: cat.intro,
    ...localeAlternates(locale, `/gear/${cat.slug}`),
  };
}

export default async function GearCategoryPage({ params }: { params: Params }) {
  const { category } = await params;
  const { locale, t } = await getI18n();
  const cat = getGearCategory(category, locale);
  if (!cat) notFound();

  const others = getGearCategories(locale).filter((c) => c.slug !== cat.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    inLanguage: locale,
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
            { label: t.common.home, href: "/" },
            { label: t.gear.title, href: "/gear" },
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
                    <span className="gear-card__species">{t.gear.species[pick.species]}</span>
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
                          {t.gear.merchants[b.merchant]}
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
          {t.gear.categoryNote}
        </p>

        <h2 className="h6 text-uppercase text-muted mt-5 mb-2">{t.gear.more}</h2>
        <div className="d-flex flex-wrap gap-2">
          {others.map((c) => (
            <Link key={c.slug} href={`/gear/${c.slug}`} className="footer-chip">
              {c.title}
            </Link>
          ))}
          <Link href="/guides" className="footer-chip">
            {t.nav.allGuides}
          </Link>
        </div>
      </section>
    </>
  );
}
