// ชุด Avatar การ์ตูนน่ารัก 6 แบบ (ใช้ในหน้าโปรไฟล์, ล็อบบี้, และสกอร์บอร์ด)
const INK = "#1c2456";

function AvatarArt({ id }) {
  switch (id) {
    case "fox":
      return (
        <>
          <polygon points="18,32 24,10 38,24" fill="#ff9f43" />
          <polygon points="62,32 56,10 42,24" fill="#ff9f43" />
          <circle cx="40" cy="44" r="24" fill="#ff9f43" />
          <path d="M22 48c0 12 10 20 18 20s18-8 18-20c-6-2-12 2-18 8-6-6-12-10-18-8z" fill="#fff" />
          <circle cx="31" cy="40" r="3.4" fill={INK} stroke="none" />
          <circle cx="49" cy="40" r="3.4" fill={INK} stroke="none" />
          <polygon points="36,48 44,48 40,54" fill={INK} stroke="none" />
        </>
      );
    case "bear":
      return (
        <>
          <circle cx="22" cy="24" r="9" fill="#b57c4b" />
          <circle cx="58" cy="24" r="9" fill="#b57c4b" />
          <circle cx="40" cy="44" r="24" fill="#c98e5b" />
          <ellipse cx="40" cy="50" rx="11" ry="8" fill="#ffe8d6" />
          <circle cx="31" cy="39" r="3.2" fill={INK} stroke="none" />
          <circle cx="49" cy="39" r="3.2" fill={INK} stroke="none" />
          <circle cx="40" cy="48" r="3.4" fill={INK} stroke="none" />
        </>
      );
    case "frog":
      return (
        <>
          <circle cx="25" cy="24" r="10" fill="#70d6a3" />
          <circle cx="55" cy="24" r="10" fill="#70d6a3" />
          <ellipse cx="40" cy="45" rx="26" ry="21" fill="#8fe3c0" />
          <circle cx="25" cy="24" r="4.5" fill="#fff" stroke="none" />
          <circle cx="55" cy="24" r="4.5" fill="#fff" stroke="none" />
          <circle cx="25" cy="24" r="2.6" fill={INK} stroke="none" />
          <circle cx="55" cy="24" r="2.6" fill={INK} stroke="none" />
          <circle cx="25" cy="48" r="4" fill="#ff8fa3" stroke="none" opacity="0.7" />
          <circle cx="55" cy="48" r="4" fill="#ff8fa3" stroke="none" opacity="0.7" />
          <path d="M30 50q10 8 20 0" fill="none" />
        </>
      );
    case "bot":
      return (
        <>
          <line x1="40" y1="8" x2="40" y2="18" />
          <circle cx="40" cy="8" r="4" fill="#ff6b7a" />
          <rect x="16" y="20" width="48" height="44" rx="14" fill="#bce8f7" />
          <rect x="23" y="30" width="34" height="18" rx="8" fill="#19345f" />
          <circle cx="33" cy="39" r="3.5" fill="#7de3dc" stroke="none" />
          <circle cx="47" cy="39" r="3.5" fill="#7de3dc" stroke="none" />
          <line x1="31" y1="56" x2="49" y2="56" />
        </>
      );
    case "alien":
      return (
        <>
          <path d="M40 16c18 0 26 14 24 30-2 14-14 22-24 22S18 60 16 46c-2-16 6-30 24-30z" fill="#c084fc" />
          <ellipse cx="30" cy="40" rx="6" ry="8" fill="#19345f" transform="rotate(-12 30 40)" />
          <ellipse cx="50" cy="40" rx="6" ry="8" fill="#19345f" transform="rotate(12 50 40)" />
          <circle cx="29" cy="38" r="2" fill="#fff" stroke="none" />
          <circle cx="49" cy="38" r="2" fill="#fff" stroke="none" />
          <path d="M35 55q5 4 10 0" fill="none" />
        </>
      );
    default: // cat
      return (
        <>
          <polygon points="18,34 22,12 38,24" fill="#ffcf33" />
          <polygon points="62,34 58,12 42,24" fill="#ffcf33" />
          <circle cx="40" cy="44" r="24" fill="#fff3c4" />
          <circle cx="31" cy="41" r="3.3" fill={INK} stroke="none" />
          <circle cx="49" cy="41" r="3.3" fill={INK} stroke="none" />
          <circle cx="24" cy="48" r="4" fill="#ff8fa3" stroke="none" opacity="0.65" />
          <circle cx="56" cy="48" r="4" fill="#ff8fa3" stroke="none" opacity="0.65" />
          <path d="M35 49q2.5 4 5 0 2.5 4 5 0" fill="none" />
        </>
      );
  }
}

export default function Avatar({ id = "cat", size = 44, className = "" }) {
  return (
    <svg
      className={`avatar-svg ${className}`}
      width={size}
      height={size}
      viewBox="0 0 80 80"
      aria-hidden="true"
    >
      <g stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <AvatarArt id={id} />
      </g>
    </svg>
  );
}
