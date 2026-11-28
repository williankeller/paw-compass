import Link from "next/link";

const TOOL_LINKS = [
  { href: "/foods", label: "Can my pet eat that?" },
  { href: "/plants", label: "Toxic plants" },
  { href: "/tools/chocolate-toxicity-calculator", label: "Chocolate toxicity" },
  { href: "/tools/pet-age-calculator", label: "Age calculator" },
  { href: "/tools/food-portion-calculator", label: "Food portions" },
  { href: "/tools/vaccine-timeline", label: "Vaccine timeline" },
  { href: "/guides/new-puppy-checklist", label: "New puppy checklist" },
  { href: "/guides/new-kitten-checklist", label: "New kitten checklist" },
  { href: "/gear", label: "Gear picks" },
  { href: "/my-pets", label: "My pets" },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <>
      <section className="container mt-5">
        <div className="row g-4 align-items-start">
          <div className="col-12 col-md-5">
            <h5 className="mb-2">PawCompass</h5>
            <p className="small text-muted mb-3">
              Straight answers and simple tools for pet owners, checked against veterinary sources
              and kept current.
            </p>
            <ul className="list-inline small mb-0">
              <li className="list-inline-item">
                <Link href="/about">About</Link>
              </li>
              <li className="list-inline-item text-muted">·</li>
              <li className="list-inline-item">
                <Link href="/guides">Guides & tools</Link>
              </li>
              <li className="list-inline-item text-muted">·</li>
              <li className="list-inline-item">
                <Link href="/terms/privacy-policy">Privacy</Link>
              </li>
              <li className="list-inline-item text-muted">·</li>
              <li className="list-inline-item">
                <Link href="/terms/terms-of-service">Terms</Link>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-7">
            <h6 className="text-uppercase text-muted small mb-2">Tools</h6>
            <div className="d-flex flex-wrap gap-2">
              {TOOL_LINKS.map((t) => (
                <Link key={t.href} href={t.href} className="footer-chip">
                  {t.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container mt-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 border-top py-3">
          <p className="small text-muted mb-0">
            Educational content, not veterinary advice. When in doubt, ask your vet.
          </p>
          <p className="small text-muted mb-0">© {year} PawCompass</p>
        </div>
      </section>
    </>
  );
}
