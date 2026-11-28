import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { getFoods } from "@/lib/foods";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pawcompass.com";

export const metadata: Metadata = {
  title: { absolute: "PawCompass: Straight answers and tools for pet owners" },
  description:
    "Check which foods are safe for your dog or cat, convert pet years to human years, and keep a profile for every companion. Free tools, checked against veterinary sources.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const dangers = getFoods().filter((f) => f.dog.verdict === "danger");

  return (
    <>
      <JsonLd data={[websiteJsonLd(siteUrl), organizationJsonLd(siteUrl)]} />
      <section className="home-container d-flex align-items-center">
        <div className="container">
          <div className="row home__content w-100 align-items-center">
            <div className="col-md-5 d-none d-md-block" aria-hidden="true"></div>
            <div className="col-md-7 home__content__right">
              <h1 className="home__intro mb-2">Straight answers for pet owners</h1>
              <p className="home__subtitle mb-4">
                Is that food safe? How old is my dog, really? Quick, honest answers checked against
                veterinary sources. No account, no noise.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Link href="/foods" className="btn btn-purple btn-lg">
                  <i className="bi bi-egg-fried me-2" aria-hidden="true"></i>
                  Can my pet eat that?
                </Link>
                <Link href="/tools/pet-age-calculator" className="btn btn-light btn-lg">
                  <i className="bi bi-calendar-heart me-2" aria-hidden="true"></i>
                  Age calculator
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container my-5">
        <h2 className="h3 mb-1">Answers & tools</h2>
        <p className="text-muted mb-4">
          The questions every pet owner looks up sooner or later, answered and kept current.
        </p>
        <div className="row g-3">
          <div className="col-12 col-md-4 d-flex">
            <Link href="/foods" className="guide-card">
              <span className="guide-card__icon text-danger">
                <i className="bi bi-egg-fried" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">Can my pet eat that?</span>
              <span className="guide-card__text">
                Chocolate, grapes, cheese and 30+ more foods, with verdicts for dogs and cats.
              </span>
            </Link>
          </div>
          <div className="col-12 col-md-4 d-flex">
            <Link href="/plants" className="guide-card">
              <span className="guide-card__icon text-success">
                <i className="bi bi-flower1" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">Toxic plants lookup</span>
              <span className="guide-card__text">
                Houseplants and garden plants rated for dogs and cats, with pet-safe picks.
              </span>
            </Link>
          </div>
          <div className="col-12 col-md-4 d-flex">
            <Link href="/tools/chocolate-toxicity-calculator" className="guide-card">
              <span className="guide-card__icon text-danger">
                <i className="bi bi-exclamation-octagon" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">Chocolate toxicity calculator</span>
              <span className="guide-card__text">
                Dog ate chocolate? Estimate the risk and get clear next steps.
              </span>
            </Link>
          </div>
          <div className="col-12 col-md-4 d-flex">
            <Link href="/tools/pet-age-calculator" className="guide-card">
              <span className="guide-card__icon text-purple">
                <i className="bi bi-calendar-heart" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">Pet age calculator</span>
              <span className="guide-card__text">
                Dog and cat years to human years, adjusted for size, with life stages.
              </span>
            </Link>
          </div>
          <div className="col-12 col-md-4 d-flex">
            <Link href="/tools/vaccine-timeline" className="guide-card">
              <span className="guide-card__icon text-primary">
                <i className="bi bi-shield-plus" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">Vaccine timeline</span>
              <span className="guide-card__text">
                Your puppy or kitten&apos;s shot schedule, mapped to real dates from their birthday.
              </span>
            </Link>
          </div>
          <div className="col-12 col-md-4 d-flex">
            <Link href="/tools/food-portion-calculator" className="guide-card">
              <span className="guide-card__icon text-orange">
                <i className="bi bi-cup-hot" aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">Food portion calculator</span>
              <span className="guide-card__text">
                Daily calories from the veterinary formula, converted to cups of your food.
              </span>
            </Link>
          </div>
        </div>
        <p className="mt-3 mb-0">
          <Link href="/guides">All guides & tools</Link>, including the new puppy and kitten
          checklists and your pet profiles.
        </p>
      </section>

      <section className="discover-places py-5 mb-0">
        <div className="container">
          <h2 className="h3 mb-1">Foods to keep away from dogs</h2>
          <p className="text-muted mb-4">
            The most dangerous common foods. Tap one for signs to watch for and what to do.
          </p>
          <div className="d-flex flex-wrap gap-2">
            {dangers.map((f) => (
              <Link key={f.slug} href={`/foods/${f.slug}`} className="footer-chip">
                <i className="bi bi-x-octagon-fill text-danger me-1" aria-hidden="true"></i>
                {f.short ?? f.name}
              </Link>
            ))}
            <Link href="/foods" className="footer-chip fw-semibold">
              See all foods
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
