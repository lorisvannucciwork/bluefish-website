// Drawings for the Delivery bag, in the same woodblock-print style as the phone menu.

type ArtProps = { className?: string };

const INK = "#0B203B";
const CLOTH = "#1F6FB2";
const CLOTH_LIGHT = "#2D86CF";
const PAPER = "#FBF7F0";
const VERMILION = "#C8371D";

/** The bag: a furoshiki cloth bundle tied at the top. */
export function FuroshikiIcon({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <ellipse cx="24" cy="44" rx="13" ry="2.2" fill={INK} opacity=".16" />
      <path
        d="M8.5,25 C7,34 11,42.5 24,42.5 C37,42.5 41,34 39.5,25 C35,21.5 13,21.5 8.5,25 Z"
        fill={CLOTH}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <g fill="none" stroke="#fff" strokeWidth="1.25" strokeLinecap="round" opacity=".8">
        <path d="M13.5,34 a3.5,3.5 0 0 1 7,0 M15.6,34 a1.4,1.4 0 0 1 2.8,0" />
        <path d="M20.5,34 a3.5,3.5 0 0 1 7,0 M22.6,34 a1.4,1.4 0 0 1 2.8,0" />
        <path d="M27.5,34 a3.5,3.5 0 0 1 7,0 M29.6,34 a1.4,1.4 0 0 1 2.8,0" />
        <path d="M17,39.2 a3.5,3.5 0 0 1 7,0 M24,39.2 a3.5,3.5 0 0 1 7,0" />
      </g>
      <path d="M17.5,26 C20,28.6 28,28.6 30.5,26" fill="none" stroke={INK} strokeWidth="1.2" opacity=".55" />
      <path
        d="M24,23.5 C19.5,22.5 13.8,16.5 16,11.6 C18,8 22.6,13.2 24,21.5"
        fill={CLOTH_LIGHT}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M24,23.5 C28.5,22.5 34.2,16.5 32,11.6 C30,8 25.4,13.2 24,21.5"
        fill={CLOTH_LIGHT}
        stroke={INK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <ellipse cx="24" cy="23" rx="3.7" ry="2.7" fill={CLOTH} stroke={INK} strokeWidth="1.6" />
    </svg>
  );
}

/** Red seal with a fish, used as the Blue Fish mark on the bill. */
export function FishSeal({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="9" fill={VERMILION} />
      <rect x="7" y="7" width="34" height="34" rx="6" fill="none" stroke={PAPER} strokeWidth="1.6" />
      <path d="M11,24 C15.5,16.5 26.5,16.5 31,24 C26.5,31.5 15.5,31.5 11,24 Z" fill={PAPER} />
      <path d="M30,24 L37,18 L35.6,24 L37,30 Z" fill={PAPER} />
      <circle cx="16.4" cy="22.8" r="1.5" fill={VERMILION} />
      <path d="M21,19.6 C22.8,22 22.8,26 21,28.4" fill="none" stroke={VERMILION} strokeWidth="1.3" />
    </svg>
  );
}

/** Ink stamp for the "order sent" screen. */
export function SentStamp({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 124 64" className={className} aria-hidden="true">
      <rect x="3" y="3" width="118" height="58" rx="12" fill="none" stroke={VERMILION} strokeWidth="4" />
      <rect x="10" y="10" width="104" height="44" rx="7" fill="none" stroke={VERMILION} strokeWidth="1.5" />
      <text
        x="62"
        y="41"
        textAnchor="middle"
        fontSize="25"
        fontWeight="700"
        letterSpacing="5"
        fill={VERMILION}
        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
      >
        SENT
      </text>
    </svg>
  );
}

// Starts one wave before the left edge and ends one after the right edge,
// so the waves can slide in from either side without showing a gap.
function wave(y: number, step: number, rise: number, width = 480, bottom = 150) {
  let d = `M${-step},${y} Q${-step / 2},${y - rise} 0,${y}`;
  for (let x = step; x <= width + step; x += step) d += ` T${x},${y}`;
  return `${d} L${width + step},${bottom} L${-step},${bottom} Z`;
}

const WAVE_BACK = wave(110, 64, 9);
const WAVE_MID = wave(123, 48, 8);
const WAVE_FRONT = wave(139, 96, 9);
const STARS: [number, number, number][] = [
  [36, 22, 1.1],
  [88, 44, 0.9],
  [146, 16, 1.2],
  [196, 38, 0.8],
  [244, 14, 1],
  [300, 22, 0.8],
  [456, 40, 1],
];

/** Header picture: evening sea with the sun, a snowy peak and a small sailboat. */
export function SheetScene({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 480 150" preserveAspectRatio="xMaxYMax slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bag-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B203B" />
          <stop offset=".7" stopColor="#183F6B" />
          <stop offset="1" stopColor="#25527F" />
        </linearGradient>
        <radialGradient id="bag-glow" cx="410" cy="96" r="170" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F2A65A" stopOpacity=".5" />
          <stop offset="1" stopColor="#F2A65A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="150" fill="url(#bag-sky)" />
      <rect width="480" height="150" fill="url(#bag-glow)" />
      <g fill={PAPER}>
        {STARS.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} opacity=".55" />
        ))}
      </g>
      <g fill={PAPER} opacity=".2">
        <rect x="246" y="36" width="92" height="7" rx="3.5" />
        <rect x="270" y="46" width="72" height="7" rx="3.5" />
        <rect x="352" y="20" width="48" height="6" rx="3" />
      </g>
      <circle className="bag-sun" cx="412" cy="84" r="30" fill="#E2502F" />
      <path d="M284,124 L337,72 Q351,58 365,72 L420,124 Z" fill="#1E3D66" />
      <path
        d="M328,81 L337,72 Q351,58 365,72 L374,81 L367,78 L361,85 L355,77 L349,85 L343,77 L336,84 Z"
        fill="#EEF4F8"
      />
      <path className="bag-wave-back" d={WAVE_BACK} fill="#0F4F86" />
      <g className="bag-boat">
        <path d="M398,113 L434,113 L428,121 L404,121 Z" fill={INK} />
        <path d="M416.5,112 L416.5,88 L432,110 Z" fill={PAPER} />
        <path d="M414.5,111 L414.5,93 L404,110 Z" fill="#E7D9C4" />
      </g>
      <path className="bag-wave-mid" d={WAVE_MID} fill="#0084D1" />
      <path d={WAVE_FRONT} fill={PAPER} />
    </svg>
  );
}

/** Red origami crane that carries the order away. */
export function PaperCrane({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 120 72" className={className} aria-hidden="true">
      <g stroke={INK} strokeWidth="1.3" strokeLinejoin="round">
        {/* far wing */}
        <path d="M49,51 L34,6 L67,48 Z" fill="#F1D9C9" />
        {/* neck and head, bent down at the tip */}
        <path d="M45,53 L58,58 L17,17 Z" fill="#B5381F" />
        <path d="M17,17 L8,28 L21,22 Z" fill="#B5381F" />
        {/* tail */}
        <path d="M75,53 L62,58 L112,15 Z" fill="#B5381F" />
        {/* body */}
        <path d="M47,53 L60,45 L73,53 L60,64 Z" fill="#D9472B" />
        {/* near wing with a fold */}
        <path d="M53,52 L92,3 L75,53 Z" fill="#E2614A" />
        <path d="M64,52 L92,3" fill="none" strokeWidth=".9" opacity=".5" />
      </g>
    </svg>
  );
}

/** Empty bag: an open furoshiki cloth with an empty plate and chopsticks. */
export function EmptyCloth({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 160 112" className={className} aria-hidden="true">
      <ellipse cx="80" cy="104" rx="50" ry="5" fill={INK} opacity=".1" />
      <path d="M80,12 L148,56 L80,100 L12,56 Z" fill={CLOTH} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".7">
        <path d="M44,58 a6,6 0 0 1 12,0 M47.5,58 a2.5,2.5 0 0 1 5,0" />
        <path d="M104,58 a6,6 0 0 1 12,0 M107.5,58 a2.5,2.5 0 0 1 5,0" />
        <path d="M74,30 a6,6 0 0 1 12,0 M77.5,30 a2.5,2.5 0 0 1 5,0" />
        <path d="M74,88 a6,6 0 0 1 12,0 M77.5,88 a2.5,2.5 0 0 1 5,0" />
      </g>
      <circle cx="80" cy="57" r="19" fill={PAPER} stroke={INK} strokeWidth="2" />
      <circle cx="80" cy="57" r="12.5" fill="none" stroke="#C68B59" strokeWidth="1.4" opacity=".7" />
      <g stroke="#C68B59" strokeWidth="3.2" strokeLinecap="round">
        <path d="M100,34 L136,82" />
        <path d="M107,31 L142,78" />
      </g>
    </svg>
  );
}
