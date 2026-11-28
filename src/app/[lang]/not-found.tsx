import Link from "@/components/LocaleLink";
import NotFoundPet from "@/components/NotFoundPet";
import { getI18n } from "@/lib/i18n-server";
import { rich } from "@/lib/rich";

export default async function NotFound() {
  const { t } = await getI18n();
  const n = t.notFound;
  return (
    <section className="notfound">
      <title>{`${n.metaTitle} | PawCompass`}</title>
      <meta name="robots" content="noindex, nofollow" />
      <div className="container">
        <div className="row align-items-center justify-content-center g-5">
          <div className="col-lg-5 order-lg-1 order-1 text-center">
            <NotFoundPet />
          </div>
          <div className="col-lg-6 order-lg-2 order-2">
            <p className="notfound__eyebrow">{n.eyebrow}</p>
            <h1 className="notfound__title">{n.title}</h1>
            <p className="notfound__lead">{n.lead}</p>
            <div className="notfound__actions">
              <Link href="/" className="btn btn-purple btn-lg">
                <i className="bi bi-house-door-fill me-2" aria-hidden="true" />
                {n.home}
              </Link>
              <Link href="/foods" className="btn btn-notfound-ghost btn-lg">
                <i className="bi bi-egg-fried me-2" aria-hidden="true" />
                {n.food}
              </Link>
            </div>
            <p className="notfound__hint">
              {rich(n.hint, {
                link: <Link href="/tools/pet-age-calculator">{n.hintLink}</Link>,
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
