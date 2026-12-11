import { Link } from "react-router-dom";

// Original EliteMart mark: a golden crown over a basket with EM, on a violet-to-pink gradient.
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="EliteMart logo">
      <defs><linearGradient id="emg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7b2ff7" /><stop offset="1" stopColor="#ff2e93" /></linearGradient></defs>
      <rect width="48" height="48" rx="13" fill="url(#emg)" />
      <path d="M13 18l2-9 6 5 3-8 3 8 6-5 2 9z" fill="#ffd23f" stroke="#fff3b0" strokeWidth="1" strokeLinejoin="round" />
      <path d="M9 19h30l-3.2 18.2a3 3 0 0 1-3 2.5H15.2a3 3 0 0 1-3-2.5z" fill="#2b1a3f" />
      <text x="24" y="34" textAnchor="middle" fontFamily="Sora, Arial, sans-serif" fontWeight="800" fontSize="13" fill="#ffd23f">EM</text>
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="logo" aria-label="EliteMart home">
      <LogoMark />
      <span className="logo-text">Elite<b>Mart</b><small className={light ? "light" : ""}>Freshness at your doorstep</small></span>
    </Link>
  );
}
