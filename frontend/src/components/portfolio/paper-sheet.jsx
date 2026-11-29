const PAPER_SHAPE =
  "M0 0H1440V770L1390 779 1344 767 1296 789 1241 773 1188 790 1143 776 1080 800 1026 778 965 795 918 779 856 801 804 781 749 797 696 779 638 802 585 778 530 797 477 777 419 799 365 778 307 796 251 776 193 794 140 777 84 797 35 779 0 789Z";

export default function PaperSheet({ id, flipped = false }) {
  return (
    <svg
      aria-hidden="true"
      className={`paper-art${flipped ? " paper-art--flipped" : ""}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`paper-tone-${id}`} x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.68" stopColor="#f7f7f7" />
          <stop offset="1" stopColor="#e8e8e8" />
        </linearGradient>
        <linearGradient id={`paper-gloss-${id}`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.46" />
          <stop offset="0.48" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <filter id={`paper-shadow-${id}`} x="-5%" y="-5%" width="110%" height="120%">
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="12"
            floodColor="#000000"
            floodOpacity="0.22"
          />
        </filter>
        <filter id={`paper-grain-${id}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="2"
            seed={id === "top" ? "4" : "9"}
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.07" />
          </feComponentTransfer>
        </filter>
      </defs>
      <path
        d={PAPER_SHAPE}
        fill={`url(#paper-tone-${id})`}
        filter={`url(#paper-shadow-${id})`}
      />
      <path d={PAPER_SHAPE} filter={`url(#paper-grain-${id})`} opacity="0.28" />
      <path d={PAPER_SHAPE} fill={`url(#paper-gloss-${id})`} />
      <path
        d={PAPER_SHAPE}
        fill="none"
        stroke="#d4d4d4"
        strokeOpacity="0.7"
        strokeWidth="2"
      />
    </svg>
  );
}
