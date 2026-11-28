import type { Metadata } from "next";
import ChocolateCalculator from "@/components/ChocolateCalculator";
import HotlineList from "@/components/HotlineList";
import JsonLd from "@/components/JsonLd";
import Link from "@/components/LocaleLink";
import TelevetCta from "@/components/TelevetCta";
import VetDisclaimer from "@/components/VetDisclaimer";
import { getI18n, localeAlternates } from "@/lib/i18n-server";
import { rich } from "@/lib/rich";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.dogAteChocolate.metaTitle,
    description: t.dogAteChocolate.metaDescription,
    ...localeAlternates(locale, "/dog-ate-chocolate"),
  };
}

export default async function DogAteChocolatePage() {
  const { locale, t } = await getI18n();
  const d = t.dogAteChocolate;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: d.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <JsonLd data={[jsonLd]} />
      <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "46rem" }}>
        <h1 className="mb-2">{d.title}</h1>
        <p className="lead">{d.lead}</p>

        <div className="emergency-strip">
          <p className="mb-1 fw-semibold">
            <i className="bi bi-telephone-fill me-2" aria-hidden="true"></i>
            {d.unwell}
          </p>
          <HotlineList className="mb-0" />
        </div>

        <h2 className="h4 mt-5 mb-2">{d.stepsTitle}</h2>
        <ol className="steps-list">
          {d.steps.map((step) => (
            <li key={step.strong}>
              <strong>{step.strong}</strong>
              {step.text}
            </li>
          ))}
        </ol>

        <h2 className="h4 mt-5 mb-3">{d.estimateTitle}</h2>
        <ChocolateCalculator
          offerCta={<TelevetCta variant="offer" />}
          urgentCta={<TelevetCta variant="urgent" />}
        />

        <h2 className="h4 mt-5 mb-2">{d.whyTitle}</h2>
        <p className="text-body-secondary">{d.why}</p>

        <h2 className="h4 mt-5 mb-2">{d.signsTitle}</h2>
        <ul>
          {d.signs.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="text-body-secondary">{d.signsTiming}</p>

        <h2 className="h4 mt-5 mb-3">{d.faqTitle}</h2>
        <div className="faq-list">
          {d.faq.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}</summary>
              <p className="mb-0 mt-2 text-body-secondary">{item.a}</p>
            </details>
          ))}
        </div>

        <p className="text-muted small mt-4 mb-0">
          {rich(d.related, {
            chocolate: <Link href="/foods/chocolate">{d.relatedChocolate}</Link>,
            foods: <Link href="/foods">{d.relatedFoods}</Link>,
          })}
        </p>

        <VetDisclaimer poison />
      </section>
    </>
  );
}
