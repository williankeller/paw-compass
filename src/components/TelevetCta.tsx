import { TELEVET, VETSTER_ENABLED, VETSTER_LINK } from "@/lib/affiliates";
import { POISON_HOTLINES, telHref } from "@/lib/hotlines";
import { fmt } from "@/lib/i18n";
import { getI18n } from "@/lib/i18n-server";
import { rich } from "@/lib/rich";
import HotlineList from "./HotlineList";

/**
 * Risk-tiered next-step block.
 *
 * variant="urgent": the pet may be in real danger. Hotlines and ER only, never
 * an affiliate link, so nothing sits between a frightened owner and the right
 * call.
 *
 * variant="offer": low-stakes (minimal/mild result, or general guidance). A
 * televet button is appropriate here and only here, shown only when a real
 * partner link is live, with FTC disclosure. Hotlines still listed as backup.
 */
export default async function TelevetCta({ variant }: { variant: "offer" | "urgent" }) {
  const { t } = await getI18n();
  const e = t.emergency;
  const { aspca, pph } = POISON_HOTLINES;

  if (variant === "urgent") {
    return (
      <div className="cta-urgent" role="group" aria-label={e.groupLabel}>
        <p className="cta-urgent__lead mb-2">
          <i className="bi bi-telephone-fill me-2" aria-hidden="true"></i>
          {e.callNow}
        </p>
        <HotlineList className="cta-urgent__list mb-2" />
        <p className="cta-urgent__note mb-0">{e.hotlineNote}</p>
      </div>
    );
  }

  return (
    <div className="cta-offer">
      {VETSTER_ENABLED ? (
        <>
          <a
            className="btn btn-purple btn-lg w-100 justify-content-center d-flex align-items-center"
            href={VETSTER_LINK}
            target="_blank"
            rel="sponsored nofollow noopener"
          >
            <i className="bi bi-camera-video me-2" aria-hidden="true"></i>
            {e.talkToVet}
          </a>
          <p className="cta-offer__disclosure mb-0 mt-2">
            {fmt(e.adDisclosure, { name: TELEVET.name, blurb: e.televetBlurb })}
          </p>
        </>
      ) : (
        <p className="cta-offer__soft mb-0">
          <i className="bi bi-chat-heart me-2" aria-hidden="true"></i>
          {e.stillUnsure}
        </p>
      )}
      <p className="cta-offer__hotlines mb-0 mt-2">
        {rich(e.alsoCall, {
          aspca: aspca.name,
          aspcaPhone: <a href={telHref(aspca.phone)}>{aspca.phone}</a>,
          pph: pph.name,
          pphPhone: <a href={telHref(pph.phone)}>{pph.phone}</a>,
        })}
      </p>
    </div>
  );
}
