import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getGearCategories } from "@/lib/gear";

export const metadata: Metadata = {
  title: "Pet gear picks: what to get and why",
  description:
    "A plain-English list of the gear worth owning for a new dog or cat, from crates and carriers to bowls and home-safety basics, with the reason each one earns its place.",
  alternates: { canonical: "/gear" },
};

export default function GearPage() {
  return (
    <section className="container mt-4 mt-sm-5 mb-5">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Gear picks" }]} />
      <h1 className="mb-2">Gear picks</h1>
      <p className="text-muted mb-4" style={{ maxWidth: "42rem" }}>
        The gear we would actually get for a new dog or cat, grouped by need. Each pick is here for
        a reason, not a brand deal: we tell you what to look for and why it matters, so you can buy
        well wherever you shop.
      </p>

      <div className="row g-3">
        {getGearCategories().map((cat) => (
          <div className="col-12 col-sm-6 col-lg-3 d-flex" key={cat.slug}>
            <Link href={`/gear/${cat.slug}`} className="guide-card">
              <span className={`guide-card__icon text-${cat.color}`}>
                <i className={`bi ${cat.icon}`} aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">{cat.title}</span>
              <span className="guide-card__text">{cat.intro}</span>
              <span className="text-muted small mt-2">{cat.picks.length} picks</span>
            </Link>
          </div>
        ))}
      </div>

      <p className="gear-note mt-4" style={{ maxWidth: "42rem" }}>
        <i className="bi bi-info-circle me-2" aria-hidden="true"></i>
        This is a reference list, not a store. Nothing here is a paid link. As we vet specific
        products, we will add where to buy them.
      </p>
    </section>
  );
}
