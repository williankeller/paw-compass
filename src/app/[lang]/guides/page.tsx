import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import { getI18n, localeAlternates } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.guides.metaTitle,
    description: t.guides.metaDescription,
    ...localeAlternates(locale, "/guides"),
  };
}

const ITEMS = [
  {
    href: "/foods",
    icon: "bi-egg-fried",
    color: "danger",
    key: "foods",
  },
  {
    href: "/plants",
    icon: "bi-flower1",
    color: "success",
    key: "plants",
  },
  {
    href: "/tools/chocolate-toxicity-calculator",
    icon: "bi-exclamation-octagon",
    color: "danger",
    key: "chocolate",
  },
  {
    href: "/tools/pet-age-calculator",
    icon: "bi-calendar-heart",
    color: "purple",
    key: "petAge",
  },
  {
    href: "/tools/food-portion-calculator",
    icon: "bi-cup-hot",
    color: "orange",
    key: "portions",
  },
  {
    href: "/tools/vaccine-timeline",
    icon: "bi-shield-plus",
    color: "primary",
    key: "vaccines",
  },
  {
    href: "/guides/new-puppy-checklist",
    icon: "bi-check2-square",
    color: "purple",
    key: "puppy",
  },
  {
    href: "/guides/new-kitten-checklist",
    icon: "bi-check2-circle",
    color: "pink",
    key: "kitten",
  },
  {
    href: "/gear",
    icon: "bi-bag-heart",
    color: "success",
    key: "gear",
  },
  {
    href: "/my-pets",
    icon: "bi-heart",
    color: "pink",
    key: "myPets",
  },
] as const;

export default async function GuidesPage() {
  const { t } = await getI18n();
  return (
    <section className="container mt-4 mt-sm-5 mb-5">
      <h1 className="mb-2">{t.guides.title}</h1>
      <p className="text-muted mb-4" style={{ maxWidth: "40rem" }}>
        {t.guides.lead}
      </p>
      <div className="row g-3">
        {ITEMS.map((item) => (
          <div className="col-12 col-sm-6 col-lg-4 d-flex" key={item.href}>
            <Link href={item.href} className="guide-card">
              <span className={`guide-card__icon text-${item.color}`}>
                <i className={`bi ${item.icon}`} aria-hidden="true"></i>
              </span>
              <span className="guide-card__title">{t.guides.items[item.key].title}</span>
              <span className="guide-card__text">{t.guides.items[item.key].text}</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
