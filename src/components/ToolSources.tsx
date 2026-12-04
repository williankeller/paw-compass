import SourceList from "@/components/SourceList";
import type { Source } from "@/lib/content/schemas";
import { fmt } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";

/** Sources block for calculator pages, matching the food and plant pages. */
export default async function ToolSources({
  sources,
  reviewed,
}: {
  sources: Source[];
  /** Date (YYYY-MM-DD) the calculator was last checked against the sources. */
  reviewed: string;
}) {
  const { locale, t } = await getI18n();
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(reviewed),
  );
  return (
    <>
      <h2 className="h6 text-uppercase text-muted mt-4 mb-1">{t.common.sourcesHeading}</h2>
      <SourceList sources={sources} />
      <p className="text-muted small mt-2 mb-0">{fmt(t.common.reviewed, { date })}.</p>
    </>
  );
}
