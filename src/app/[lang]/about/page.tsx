import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import { getI18n, localeAlternates } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: { absolute: t.about.metaTitle },
    description: t.about.metaDescription,
    ...localeAlternates(locale, "/about"),
  };
}

export default async function AboutPage() {
  const { t } = await getI18n();
  const a = t.about;
  return (
    <>
      <section className="container mt-5">
        <div className="row d-flex align-items-center">
          <div className="col-lg-8">
            <h1 className="h3">{a.title}</h1>
            <p>{a.intro}</p>

            <h2 className="h3">{a.howTitle}</h2>
            <p>{a.how1}</p>
            <p>{a.how2}</p>
          </div>
          <div className="col-lg-4 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="eager"
              src="/images/base/meevee.png"
              alt={a.photoAlt}
              className="img-fluid rounded"
              width={300}
            />
          </div>
        </div>
      </section>

      <section className="mt-5 py-4 discover-places">
        <div className="container text-center">
          <h2 className="mt-3 h3">{a.startedTitle}</h2>
          <p className="mb-0" style={{ maxWidth: "44rem", margin: "0 auto" }}>
            {a.started}
          </p>
          <div className="d-flex flex-wrap gap-2 justify-content-center mt-4 mb-3">
            <Link href="/foods" className="btn btn-purple">
              {a.ctaFoods}
            </Link>
            <Link href="/tools/pet-age-calculator" className="btn btn-notfound-ghost">
              {a.ctaAge}
            </Link>
            <Link href="/my-pets" className="btn btn-notfound-ghost">
              {a.ctaPets}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
