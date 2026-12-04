import type { Metadata } from "next";
import ChocolateCalculator from "@/components/ChocolateCalculator";
import Link from "@/components/LocaleLink";
import TelevetCta from "@/components/TelevetCta";
import ToolSources from "@/components/ToolSources";
import VetDisclaimer from "@/components/VetDisclaimer";
import { CHOCOLATE_SOURCES } from "@/lib/chocolate";
import { getI18n, localeAlternates } from "@/lib/i18n-server";
import { rich } from "@/lib/rich";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: t.chocolateTool.metaTitle,
    description: t.chocolateTool.metaDescription,
    ...localeAlternates(locale, "/tools/chocolate-toxicity-calculator"),
  };
}

export default async function ChocolateCalculatorPage() {
  const { t } = await getI18n();
  const c = t.chocolateTool;
  return (
    <section className="container mt-4 mt-sm-5 mb-5" style={{ maxWidth: "42rem" }}>
      <h1 className="mb-2">{c.title}</h1>
      <p className="text-muted mb-4">{c.lead}</p>

      <p className="mb-4">
        <Link href="/dog-ate-chocolate">{c.guideLink}</Link>
        {c.guideSuffix}
      </p>

      <ChocolateCalculator
        offerCta={<TelevetCta variant="offer" />}
        urgentCta={<TelevetCta variant="urgent" />}
      />

      <h2 className="h5 mt-5 mb-2">{c.howTitle}</h2>
      <p className="text-body-secondary">{c.how1}</p>
      <p className="text-body-secondary">
        {rich(c.how2, { grapes: <Link href="/foods/grapes">{c.grapesLink}</Link> })}
      </p>

      <ToolSources sources={CHOCOLATE_SOURCES} reviewed="2026-12-03" />

      <VetDisclaimer poison />
    </section>
  );
}
