import { getI18n } from "@/lib/i18n-server";
import type { Verdict } from "@/lib/verdict";
import VerdictBadge from "./VerdictBadge";

type SpeciesVerdict = { verdict: Verdict; note: string };

/** The side-by-side dog/cat verdict panels used on food and plant pages. */
export default async function SafetyPanels({
  dog,
  cat,
}: {
  dog: SpeciesVerdict;
  cat: SpeciesVerdict;
}) {
  const { t } = await getI18n();
  return (
    <div className="row g-3 mb-4">
      <div className="col-12 col-sm-6">
        <div className={`verdict-panel verdict-panel--${dog.verdict}`}>
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className="verdict-panel__species">
              <span aria-hidden="true">🐶</span> {t.common.dogs}
            </span>
            <VerdictBadge verdict={dog.verdict} size="lg" />
          </div>
          <p className="mb-0">{dog.note}</p>
        </div>
      </div>
      <div className="col-12 col-sm-6">
        <div className={`verdict-panel verdict-panel--${cat.verdict}`}>
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className="verdict-panel__species">
              <span aria-hidden="true">🐱</span> {t.common.cats}
            </span>
            <VerdictBadge verdict={cat.verdict} size="lg" />
          </div>
          <p className="mb-0">{cat.note}</p>
        </div>
      </div>
    </div>
  );
}
