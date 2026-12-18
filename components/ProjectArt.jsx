/* Illustrated project covers (SVG), ported 1:1 from the original art() helpers. */

const dash = (f, a) => (
  <>
    <rect x="40" y="22" width="240" height="118" rx="12" fill="#fff" stroke="#111" strokeWidth="3" />
    <rect x="40" y="22" width="240" height="20" rx="10" fill="#111" />
    <circle cx="54" cy="32" r="4" fill={a} />
    <circle cx="66" cy="32" r="4" fill="#fff" />
    <rect x="54" y="54" width="60" height="72" rx="8" fill={a} stroke="#111" strokeWidth="2.5" />
    <rect x="124" y="54" width="142" height="14" rx="7" fill="#e7e2da" />
    <rect x="124" y="76" width="110" height="14" rx="7" fill="#e7e2da" />
    <rect x="124" y="98" width="20" height="28" fill="#111" />
    <rect x="150" y="88" width="20" height="38" fill={a} stroke="#111" strokeWidth="2" />
    <rect x="176" y="80" width="20" height="46" fill="#111" />
    <rect x="202" y="70" width="20" height="56" fill={a} stroke="#111" strokeWidth="2" />
  </>
);

const video = (f, a) => (
  <>
    <rect x="34" y="22" width="150" height="110" rx="14" fill="#2a2725" stroke="#111" strokeWidth="3" />
    <circle cx="109" cy="66" r="22" fill={a} />
    <path d="M80 120a29 22 0 0 1 58 0z" fill={a} />
    <rect x="194" y="22" width="92" height="52" rx="12" fill="#fff" stroke="#111" strokeWidth="3" />
    <circle cx="240" cy="44" r="11" fill="#111" />
    <rect x="194" y="82" width="92" height="50" rx="12" fill={a} stroke="#111" strokeWidth="3" />
    <text x="240" y="113" textAnchor="middle" fontFamily="Space Grotesk,sans-serif" fontWeight="700" fontSize="15" fill="#111">LIVE</text>
    <circle cx="52" cy="38" r="5" fill="#ff3b2f" />
  </>
);

const erp = (f, a) => (
  <>
    <g stroke="#111" strokeWidth="3">
      <rect x="60" y="18" width="130" height="120" rx="10" fill="#fff" transform="rotate(-8 125 78)" />
      <rect x="120" y="22" width="130" height="120" rx="10" fill={a} transform="rotate(6 185 82)" />
    </g>
    <g fill="#111">
      <rect x="140" y="44" width="80" height="8" rx="4" transform="rotate(6 185 82)" />
      <rect x="140" y="62" width="96" height="6" rx="3" transform="rotate(6 185 82)" />
      <rect x="140" y="76" width="70" height="6" rx="3" transform="rotate(6 185 82)" />
      <rect x="140" y="90" width="90" height="6" rx="3" transform="rotate(6 185 82)" />
    </g>
    <text x="200" y="128" fontFamily="Unbounded,sans-serif" fontWeight="900" fontSize="18" fill="#111" transform="rotate(6 185 82)">₹ INV</text>
  </>
);

const pipe = (f, a) => (
  <>
    <g stroke="#111" strokeWidth="3" fill="#fff">
      <circle cx="56" cy="70" r="26" />
      <rect x="128" y="44" width="64" height="52" rx="10" fill={a} />
      <path d="M230 46h56v48h-56z" />
      <ellipse cx="258" cy="46" rx="28" ry="9" />
    </g>
    <path d="M58 58a10 10 0 1 0 .1 0M50 80c3 6 13 6 16 0" fill="none" stroke="#111" strokeWidth="3" />
    <path d="M84 70h40M194 70h32" stroke="#111" strokeWidth="3" strokeDasharray="6 5">
      <animate attributeName="stroke-dashoffset" from="22" to="0" dur="1s" repeatCount="indefinite" />
    </path>
    <text x="160" y="77" textAnchor="middle" fontFamily="Space Grotesk,sans-serif" fontWeight="700" fontSize="14" fill="#111">ETL</text>
  </>
);

const heart = (f, a) => (
  <>
    <path d="M160 138s-62-36-62-78a32 32 0 0 1 62-12 32 32 0 0 1 62 12c0 42-62 78-62 78z" fill={a} stroke="#111" strokeWidth="3.5" />
    <path d="M110 82h26l10-20 14 40 12-26 8 6h30" fill="none" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
    <rect x="226" y="30" width="66" height="34" rx="14" fill="#fff" stroke="#111" strokeWidth="3" />
    <circle cx="246" cy="47" r="4" fill="#111" />
    <circle cx="259" cy="47" r="4" fill="#111" />
    <circle cx="272" cy="47" r="4" fill="#111" />
  </>
);

const wts = (f, a) => (
  <>
    <g fontFamily="Unbounded,sans-serif" fontWeight="900">
      <text x="20" y="58" fontSize="34" fill="#111">BUILD.</text>
      <text x="20" y="96" fontSize="34" fill="#ff3b2f">SOLVE.</text>
      <text x="20" y="134" fontSize="34" fill="none" stroke="#111" strokeWidth="1.6">GROW.</text>
    </g>
    <circle cx="262" cy="70" r="36" fill="#111" />
    <text x="262" y="78" textAnchor="middle" fontFamily="Unbounded,sans-serif" fontWeight="900" fontSize="22" fill={a}>W?</text>
  </>
);

const shapes = { dash, video, erp, pipe, heart, wts };

export default function ProjectArt({ bg, fg, acc, label, shape }) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="180" fill={bg} />
      {shapes[shape](fg, acc)}
      <text x="18" y="164" fontFamily="Unbounded,sans-serif" fontWeight="900" fontSize="22" fill={fg}>{label}</text>
    </svg>
  );
}
