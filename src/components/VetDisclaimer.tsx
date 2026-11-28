import { getI18n } from "@/lib/i18n-server";
import { POISON_HOTLINES, telHref } from "@/lib/hotlines";
import { rich } from "@/lib/rich";

/**
 * Standard footer for guide/tool pages: education vs. advice line plus the two
 * poison-control hotlines. Keep this on every safety-related page.
 */
export default async function VetDisclaimer({ poison = false }: { poison?: boolean }) {
  const { t } = await getI18n();
  const { aspca, pph } = POISON_HOTLINES;
  return (
    <div className="vet-disclaimer mt-4">
      <p className="mb-1">
        <i className="bi bi-info-circle me-1" aria-hidden="true"></i>
        {t.emergency.disclaimer}
      </p>
      {poison && (
        <p className="mb-0">
          <strong>{t.emergency.actNow}</strong>{" "}
          {rich(t.emergency.actNowBody, {
            aspca: aspca.name,
            aspcaPhone: <a href={telHref(aspca.phone)}>{aspca.phone}</a>,
            pph: pph.name,
            pphPhone: <a href={telHref(pph.phone)}>{pph.phone}</a>,
          })}
        </p>
      )}
    </div>
  );
}
