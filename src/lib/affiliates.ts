// Affiliate configuration, kept in one place so a partner link can be flipped
// on without touching page code.
//
// Vetster runs on Impact. When the PawCompass partner account is fully
// activated, paste the tracking link into VETSTER_LINK and set VETSTER_ENABLED
// to true. Until then the CTA renders as a plain "talk to a vet" note with no
// outbound affiliate link, so nothing misleading ships early.
//
// Placement rule (non-negotiable, see the chocolate/emergency pages): the
// televet CTA may only appear on low-stakes contexts (minimal/mild risk,
// general guidance). It must never sit between a frightened owner and the
// right call on a moderate-or-worse result. Those states show hotlines and ER
// only.

export const VETSTER_ENABLED = false;

/** Impact tracking link for Vetster. Paste the real link here when live. */
export const VETSTER_LINK = "https://vetster.com/";

export const TELEVET = {
  name: "Vetster",
  blurb: "licensed vets online, often from around $30",
};
