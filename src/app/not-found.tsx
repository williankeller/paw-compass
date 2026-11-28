import type { Metadata } from "next";
import Link from "next/link";
import NotFoundPet from "@/components/NotFoundPet";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <div className="row align-items-center justify-content-center g-5">
          <div className="col-lg-5 order-lg-1 order-1 text-center">
            <NotFoundPet />
          </div>
          <div className="col-lg-6 order-lg-2 order-2">
            <p className="notfound__eyebrow">Error 404</p>
            <h1 className="notfound__title">This page ran off the leash</h1>
            <p className="notfound__lead">
              We sniffed around every food bowl and could not find the page you were after. It may
              have moved, changed its name, or never existed.
            </p>
            <div className="notfound__actions">
              <Link href="/" className="btn btn-purple btn-lg">
                <i className="bi bi-house-door-fill me-2" aria-hidden="true" />
                Back to home
              </Link>
              <Link href="/foods" className="btn btn-notfound-ghost btn-lg">
                <i className="bi bi-egg-fried me-2" aria-hidden="true" />
                Check a food
              </Link>
            </div>
            <p className="notfound__hint">
              Curious how old your pet really is? Try the{" "}
              <Link href="/tools/pet-age-calculator">age calculator</Link>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
