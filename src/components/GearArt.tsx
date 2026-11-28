// Hand-drawn line illustrations for gear picks. One simple, consistent line-art
// style: 64x64 viewBox, single-weight rounded strokes in `currentColor` (so each
// piece inherits its category tint from a `text-<color>` class on the parent).
// Picks without a custom illustration fall back to their Bootstrap icon, so new
// categories look intentional before their art is drawn.

type Props = {
  id: string;
  fallbackIcon: string;
};

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

// Each entry draws one pick. Keyed by the pick id in gear.ts.
const ART: Record<string, React.ReactNode> = {
  // Crate with a divider: barred box with a top handle and a cross bar.
  "crate-divider": (
    <Svg>
      <path {...S} d="M26 11q6-4 12 0" />
      <rect {...S} x="9" y="16" width="46" height="37" rx="4" />
      <path {...S} d="M24 16v37M32 16v37M40 16v37M9 35h46" />
    </Svg>
  ),
  // No-pull harness and leash: a looped leash handle, lead, and a snap clip.
  "no-pull-harness": (
    <Svg>
      <rect {...S} x="12" y="9" width="15" height="11" rx="5.5" />
      <path {...S} d="M25 19c7 8 6 16 12 22" />
      <rect {...S} x="32" y="41" width="10" height="15" rx="5" />
      <path {...S} d="M42 45v7" />
    </Svg>
  ),
  // Teething chew toy: the classic stacked-cone KONG silhouette.
  "chew-toys": (
    <Svg>
      <circle {...S} cx="32" cy="45" r="12" />
      <circle {...S} cx="32" cy="28" r="9" />
      <circle {...S} cx="32" cy="15" r="6" />
    </Svg>
  ),
  // Washable bed: a bolstered cushion with a seam line.
  "washable-bed": (
    <Svg>
      <path {...S} d="M12 30a20 10 0 0 1 40 0v9a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" />
      <path {...S} d="M18 40h28" />
    </Svg>
  ),
  // Collar with an engraved ID tag: a buckled ring with a hanging tag.
  "id-tag": (
    <Svg>
      <circle {...S} cx="32" cy="27" r="16" />
      <rect {...S} x="29.5" y="10" width="5" height="7" rx="1.5" />
      <path {...S} d="M32 43v3" />
      <rect {...S} x="27" y="46" width="10" height="10" rx="2.5" />
    </Svg>
  ),

  // Low-sided litter box: a shallow open pan seen from a slight angle.
  "litter-box-low": (
    <Svg>
      <path {...S} d="M12 30q20-8 40 0" />
      <path {...S} d="M14 31l3 18a3 3 0 0 0 3 2h24a3 3 0 0 0 3-2l3-18" />
    </Svg>
  ),
  // Hard-sided carrier: a boxy kennel with a top handle and a barred door.
  "carrier-hard": (
    <Svg>
      <path {...S} d="M25 24v-3a7 7 0 0 1 14 0v3" />
      <rect {...S} x="12" y="24" width="40" height="28" rx="5" />
      <rect {...S} x="30" y="30" width="16" height="16" rx="2.5" />
      <path {...S} d="M36 30v16M41 30v16" />
    </Svg>
  ),
  // Scratchers: an upright sisal post on a base with a dangling toy.
  scratchers: (
    <Svg>
      <rect {...S} x="28" y="12" width="8" height="34" rx="2" />
      <rect {...S} x="17" y="46" width="30" height="6" rx="2" />
      <path {...S} d="M36 18l7-4" />
      <circle {...S} cx="45" cy="13" r="2.5" />
    </Svg>
  ),
  // Wand toys: a teaser wand with a spray of feathers.
  "wand-toys": (
    <Svg>
      <path {...S} d="M14 50l24-24" />
      <path {...S} d="M38 26l8-8M38 26l10-2M38 26l4-10" />
    </Svg>
  ),
  // Hideaway bed: a domed cave bed with a round entrance.
  "hideaway-bed": (
    <Svg>
      <path {...S} d="M12 49a20 19 0 0 1 40 0z" />
      <path {...S} d="M12 49h40" />
      <circle {...S} cx="32" cy="42" r="8" />
    </Svg>
  ),
};

export default function GearArt({ id, fallbackIcon }: Props) {
  const art = ART[id];
  if (art) return art;
  return <i className={`bi ${fallbackIcon}`} aria-hidden="true"></i>;
}
