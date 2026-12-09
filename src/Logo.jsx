import { COMPANY } from "./config.js";

// Monogram mark: "CS" on a sunshine-yellow tile, with an underline and a dot.
export function Mark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#FFC92B" />
      <text x="31" y="42" textAnchor="middle" fontFamily="Sora, Inter, Arial, sans-serif" fontWeight="800" fontSize="27" letterSpacing="-1.5" fill="#1C1D20">CS</text>
      <rect x="15" y="48" width="34" height="4" rx="2" fill="#1C1D20" />
      <circle cx="51" cy="13" r="3.5" fill="#1C1D20" />
    </svg>
  );
}

export default function Logo() {
  return (
    <a href="#top" className="logo" aria-label={`${COMPANY.name} home`}>
      <Mark />
      <span className="logo-text">
        <b>Crowned Skin</b>
        <small>LLC · Marketplace services</small>
      </span>
    </a>
  );
}
