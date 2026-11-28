import { getI18n } from "@/lib/i18n-server";
import { POISON_HOTLINES, telHref } from "@/lib/hotlines";

/**
 * "Call now" list: the vet first, then the poison hotlines. The hotlines are
 * US numbers, so non-US locales label them with the region.
 */
export default async function HotlineList({ className = "" }: { className?: string }) {
  const { t } = await getI18n();
  return (
    <ul className={className}>
      <li>
        {t.emergency.yourVet} <strong>{t.emergency.emergencyClinic}</strong>
      </li>
      {Object.values(POISON_HOTLINES).map((h) => (
        <li key={h.name}>
          {t.emergency.hotlineRegion}
          {h.name}: <a href={telHref(h.phone)}>{h.phone}</a>
        </li>
      ))}
    </ul>
  );
}
