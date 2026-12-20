/** Shared filters and patterns for the collage tiles. Rendered once, referenced by id. */
export default function PaperDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <filter id="vp-sh" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2" floodColor="#242422" floodOpacity="0.28" />
        </filter>
        <filter id="vp-torn" x="-20%" y="-20%" width="140%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="8" result="d" />
          <feDropShadow in="d" dx="0" dy="2.5" stdDeviation="2" floodColor="#242422" floodOpacity="0.28" />
        </filter>
        <pattern id="vp-ht" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <circle cx="3.5" cy="3.5" r="1.5" fill="#242422" />
        </pattern>
      </defs>
    </svg>
  );
}
