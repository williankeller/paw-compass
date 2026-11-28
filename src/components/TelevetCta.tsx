import { TELEVET, VETSTER_ENABLED, VETSTER_LINK } from "@/lib/affiliates";
import { POISON_HOTLINES, telHref as tel } from "@/lib/hotlines";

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
export default function TelevetCta({ variant }: { variant: "offer" | "urgent" }) {
  if (variant === "urgent") {
    return (
      <div className="cta-urgent" role="group" aria-label="Emergency next steps">
        <p className="cta-urgent__lead mb-2">
          <i className="bi bi-telephone-fill me-2" aria-hidden="true"></i>
          Do not wait for symptoms. Call now:
        </p>
        <ul className="cta-urgent__list mb-2">
          <li>
            Your vet, or your nearest <strong>emergency vet clinic</strong>
          </li>
          <li>
            {POISON_HOTLINES.aspca.name}:{" "}
            <a href={tel(POISON_HOTLINES.aspca.phone)}>{POISON_HOTLINES.aspca.phone}</a>
          </li>
          <li>
            {POISON_HOTLINES.pph.name}:{" "}
            <a href={tel(POISON_HOTLINES.pph.phone)}>{POISON_HOTLINES.pph.phone}</a>
          </li>
        </ul>
        <p className="cta-urgent__note mb-0">
          The hotlines are staffed by veterinary toxicologists and give your vet a case number to
          treat from. A consultation fee may apply.
        </p>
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
            Talk to a vet now
          </a>
          <p className="cta-offer__disclosure mb-0 mt-2">
            {TELEVET.name}: {TELEVET.blurb}. This is an ad; PawCompass may earn a commission if you
            book, at no extra cost to you.
          </p>
        </>
      ) : (
        <p className="cta-offer__soft mb-0">
          <i className="bi bi-chat-heart me-2" aria-hidden="true"></i>
          Still unsure? Talking to a vet is always a good next step, your own vet, or an online vet
          service, can help you decide whether to come in.
        </p>
      )}
      <p className="cta-offer__hotlines mb-0 mt-2">
        For a possible poisoning you can also call {POISON_HOTLINES.aspca.name} at{" "}
        <a href={tel(POISON_HOTLINES.aspca.phone)}>{POISON_HOTLINES.aspca.phone}</a> or{" "}
        {POISON_HOTLINES.pph.name} at{" "}
        <a href={tel(POISON_HOTLINES.pph.phone)}>{POISON_HOTLINES.pph.phone}</a>.
      </p>
    </div>
  );
}
