import { POISON_HOTLINES as EMERGENCY, telHref } from "@/lib/hotlines";

/**
 * Standard footer for guide/tool pages: education vs. advice line plus the two
 * poison-control hotlines. Keep this on every safety-related page.
 */
export default function VetDisclaimer({ poison = false }: { poison?: boolean }) {
  return (
    <div className="vet-disclaimer mt-4">
      <p className="mb-1">
        <i className="bi bi-info-circle me-1" aria-hidden="true"></i>
        This is general educational information, not veterinary advice. When in doubt about your own
        pet, ask your veterinarian.
      </p>
      {poison && (
        <p className="mb-0">
          <strong>If your pet just ate something risky, act now:</strong> call your vet,{" "}
          {EMERGENCY.aspca.name} at{" "}
          <a href={telHref(EMERGENCY.aspca.phone)}>{EMERGENCY.aspca.phone}</a>, or{" "}
          {EMERGENCY.pph.name} at <a href={telHref(EMERGENCY.pph.phone)}>{EMERGENCY.pph.phone}</a>{" "}
          (consultation fees may apply).
        </p>
      )}
    </div>
  );
}
