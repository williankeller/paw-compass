import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Link from "@/components/LocaleLink";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { getFoods } from "@/lib/foods";
import { getI18n, localeAlternates } from "@/lib/i18n-server";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pawcompass.com";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: { absolute: t.meta.siteTitle },
    description: t.home.metaDescription,
    ...localeAlternates(locale, "/"),
  };
}

export default async function HomePage() {
  const { locale, t } = await getI18n();
  const h = t.home;
  const dangers = getFoods(locale).filter((f) => f.dog.verdict === "danger");

  return (
    <>
      <JsonLd data={[websiteJsonLd(siteUrl), organizationJsonLd(siteUrl)]} />
      <section className="home-container d-flex align-items-center">
        <div className="container">
          <div className="row home__content w-100 align-items-center">
            <div className="col-md-5 d-none d-md-block" aria-hidden="true"></div>
            <div className="col-md-7 home__content__right">
              <h1 className="home__intro mb-2">{h.title}</h1>
              <p className="home__subtitle mb-4">{h.subtitle}</p>
              <div className="d-flex flex-wrap gap-2">
                <Link href="/foods" className="btn btn-purple btn-lg">
                  <i className="bi bi-egg-fried me-2" aria-hidden="true"></i>
                  {h.ctaFoods}
                </Link>
                <Link href="/tools/pet-age-calculator" className="btn btn-light btn-lg">
                  <i className="bi bi-calendar-heart me-2" aria-hidden="true"></i>
                  {h.ctaAge}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container my-5">
        <h2 className="h3 mb-1">{h.toolsTitle}</h2>
        <p className="text-muted mb-4">{h.toolsLead}</p>
        <div className="row g-3">
          <div className="col-12 col-md-4 d-flex">
            <Link href="/foods" className="guide-card">
              <span className="guide-card__icon text-danger">
                <i className="bi bi-egg-fried" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">{h.cards.foods.title}</span>
              <span className="guide-card__text">{h.cards.foods.text}</span>
            </Link>
          </div>
          <div className="col-12 col-md-4 d-flex">
            <Link href="/plants" className="guide-card">
              <span className="guide-card__icon text-success">
                <i className="bi bi-flower1" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">{h.cards.plants.title}</span>
              <span className="guide-card__text">{h.cards.plants.text}</span>
            </Link>
          </div>
          <div className="col-12 col-md-4 d-flex">
            <Link href="/tools/chocolate-toxicity-calculator" className="guide-card">
              <span className="guide-card__icon text-danger">
                <i className="bi bi-exclamation-octagon" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">{h.cards.chocolate.title}</span>
              <span className="guide-card__text">{h.cards.chocolate.text}</span>
            </Link>
          </div>
          <div className="col-12 col-md-4 d-flex">
            <Link href="/tools/pet-age-calculator" className="guide-card">
              <span className="guide-card__icon text-purple">
                <i className="bi bi-calendar-heart" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">{h.cards.petAge.title}</span>
              <span className="guide-card__text">{h.cards.petAge.text}</span>
            </Link>
          </div>
          <div className="col-12 col-md-4 d-flex">
            <Link href="/tools/vaccine-timeline" className="guide-card">
              <span className="guide-card__icon text-primary">
                <i className="bi bi-shield-plus" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">{h.cards.vaccines.title}</span>
              <span className="guide-card__text">{h.cards.vaccines.text}</span>
            </Link>
          </div>
          <div className="col-12 col-md-4 d-flex">
            <Link href="/tools/food-portion-calculator" className="guide-card">
              <span className="guide-card__icon text-orange">
                <i className="bi bi-cup-hot" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">{h.cards.portions.title}</span>
              <span className="guide-card__text">{h.cards.portions.text}</span>
            </Link>
          </div>
        </div>
        <p className="mt-3 mb-0">
          <Link href="/guides">{h.allGuidesLink}</Link>
          {h.allGuidesSuffix}
        </p>
      </section>

      <section className="discover-places py-5 mb-0">
        <div className="container">
          <h2 className="h3 mb-1">{h.dangerTitle}</h2>
          <p className="text-muted mb-4">{h.dangerLead}</p>
          <div className="d-flex flex-wrap gap-2">
            {dangers.map((f) => (
              <Link key={f.slug} href={`/foods/${f.slug}`} className="footer-chip">
                <i className="bi bi-x-octagon-fill text-danger me-1" aria-hidden="true"></i>
                {f.short ?? f.name}
              </Link>
            ))}
            <Link href="/foods" className="footer-chip fw-semibold">
              {h.seeAllFoods}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
