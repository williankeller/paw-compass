import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getGearCategories } from "@/lib/gear";
import { fmt } from "@/lib/i18n";
import { getI18n, localeAlternates } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.gear.metaTitle,
    description: t.gear.metaDescription,
    ...localeAlternates(locale, "/gear"),
  };
}

export default async function GearPage() {
  const { locale, t } = await getI18n();
  return (
    <section className="container mt-4 mt-sm-5 mb-5">
      <Breadcrumbs items={[{ label: t.common.home, href: "/" }, { label: t.gear.title }]} />
      <h1 className="mb-2">{t.gear.title}</h1>
      <p className="text-muted mb-4" style={{ maxWidth: "42rem" }}>
        {t.gear.lead}
      </p>

      <div className="row g-3">
        {getGearCategories(locale).map((cat) => (
          <div className="col-12 col-sm-6 col-lg-3 d-flex" key={cat.slug}>
            <Link href={`/gear/${cat.slug}`} className="guide-card">
              <span className={`guide-card__icon text-${cat.color}`}>
                <i className={`bi ${cat.icon}`} aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">{cat.title}</span>
              <span className="guide-card__text">{cat.intro}</span>
              <span className="text-muted small mt-2">
                {fmt(t.gear.picks, { n: cat.picks.length })}
              </span>
            </Link>
          </div>
        ))}
      </div>

      <p className="gear-note mt-4" style={{ maxWidth: "42rem" }}>
        <i className="bi bi-info-circle me-2" aria-hidden="true"></i>
        {t.gear.hubNote}
      </p>
    </section>
  );
}
