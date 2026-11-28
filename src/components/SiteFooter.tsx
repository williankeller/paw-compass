import { getI18n } from "@/lib/i18n-server";
import LanguageSwitcher from "./LanguageSwitcher";
import Link from "./LocaleLink";

const TOOL_LINKS = [
  { href: "/foods", label: "canMyPetEat" },
  { href: "/plants", label: "toxicPlants" },
  { href: "/tools/chocolate-toxicity-calculator", label: "chocolate" },
  { href: "/tools/pet-age-calculator", label: "petAge" },
  { href: "/tools/food-portion-calculator", label: "portions" },
  { href: "/tools/vaccine-timeline", label: "vaccines" },
  { href: "/guides/new-puppy-checklist", label: "puppyChecklist" },
  { href: "/guides/new-kitten-checklist", label: "kittenChecklist" },
  { href: "/gear", label: "gearPicks" },
  { href: "/my-pets", label: "myPets" },
] as const;

export default async function SiteFooter() {
  const { t } = await getI18n();
  const year = new Date().getFullYear();
  const label = (key: (typeof TOOL_LINKS)[number]["label"]) =>
    key in t.footer ? t.footer[key as keyof typeof t.footer] : t.nav[key as keyof typeof t.nav];

  return (
    <>
      <section className="container mt-5">
        <div className="row g-4 align-items-start">
          <div className="col-12 col-md-5">
            <h5 className="mb-2">PawCompass</h5>
            <p className="small text-muted mb-3">{t.footer.tagline}</p>
            <ul className="list-inline small mb-0">
              <li className="list-inline-item">
                <Link href="/about">{t.footer.about}</Link>
              </li>
              <li className="list-inline-item text-muted">·</li>
              <li className="list-inline-item">
                <Link href="/guides">{t.footer.guidesTools}</Link>
              </li>
              <li className="list-inline-item text-muted">·</li>
              <li className="list-inline-item">
                <Link href="/terms/privacy-policy">{t.footer.privacy}</Link>
              </li>
              <li className="list-inline-item text-muted">·</li>
              <li className="list-inline-item">
                <Link href="/terms/terms-of-service">{t.footer.terms}</Link>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-7">
            <h6 className="text-uppercase text-muted small mb-2">{t.footer.toolsHeading}</h6>
            <div className="d-flex flex-wrap gap-2">
              {TOOL_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="footer-chip">
                  {label(link.label)}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container mt-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 border-top py-3">
          <p className="small text-muted mb-0">{t.footer.disclaimer}</p>
          <LanguageSwitcher />
          <p className="small text-muted mb-0">© {year} PawCompass</p>
        </div>
      </section>
    </>
  );
}
