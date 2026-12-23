import { motion } from "motion/react";

// ภาพคำใบ้สไตล์การ์ตูนเข้าชุดกับ Head.jsx (ชุดคำถามความรู้รอบตัว 20 ข้อ)
const INK = "#1c2456";
const SUN = "#ffcf33";
const CORAL = "#ff6b7a";
const TEAL = "#19a7a0";
const MINT = "#8fe3c0";
const SKY = "#bce8f7";
const SKIN = "#ffd0ad";

function Art({ name }) {
  switch (name) {
    case "planet":
      return (
        <>
          <circle cx="34" cy="50" r="18" fill={SUN} />
          <circle cx="78" cy="50" r="10" fill="#cbd5e1" />
          <circle cx="114" cy="50" r="17" fill="#ff9f43" />
          <circle cx="152" cy="50" r="12" fill={CORAL} />
          <path d="M97 34q17-12 34 0M97 66q17 12 34 0" fill="none" stroke="#c81e3a" strokeWidth="3" strokeDasharray="4 3" />
        </>
      );
    case "tomato":
      return (
        <>
          <circle cx="90" cy="56" r="28" fill={CORAL} />
          <path d="M90 28c-6-8-18-6-16 4 6-2 10 0 16 4 6-4 10-6 16-4 2-10-10-12-16-4z" fill={TEAL} />
          <circle cx="78" cy="50" r="4" fill="#fff" stroke="none" opacity="0.7" />
          <ellipse cx="82" cy="64" rx="2.5" ry="4" fill={SUN} stroke="none" />
          <ellipse cx="98" cy="62" rx="2.5" ry="4" fill={SUN} stroke="none" />
          <ellipse cx="90" cy="72" rx="2.5" ry="4" fill={SUN} stroke="none" />
        </>
      );
    case "camel":
      return (
        <>
          <path d="M36 74v-18c0-16 14-20 28-10 8-18 28-18 36 0 12-8 26-2 26 10v18" fill="#ffd98c" />
          <path d="M126 56l14-22c4-6 14-4 14 4v8c0 6-6 8-14 8" fill="#ffd98c" />
          <circle cx="145" cy="39" r="2.2" fill={INK} stroke="none" />
          <path d="M72 32q10-14 20 0" fill="#ff9f43" />
          <line x1="20" y1="74" x2="160" y2="74" strokeWidth="4" />
        </>
      );
    case "penguin":
      return (
        <>
          <ellipse cx="90" cy="54" rx="22" ry="30" fill="#19345f" />
          <ellipse cx="90" cy="60" rx="14" ry="21" fill="#fff" stroke="none" />
          <circle cx="83" cy="38" r="2.5" fill="#fff" stroke="none" />
          <circle cx="97" cy="38" r="2.5" fill="#fff" stroke="none" />
          <polygon points="85,43 95,43 90,51" fill={SUN} />
          <rect x="26" y="76" width="128" height="10" rx="5" fill={SKY} />
          <line x1="34" y1="22" x2="34" y2="54" stroke={TEAL} strokeWidth="3.5" />
          <polygon points="34,60 28,48 40,48" fill={TEAL} stroke="none" />
        </>
      );
    case "bamboo":
      return (
        <>
          <rect x="64" y="16" width="14" height="72" rx="4" fill={MINT} />
          <line x1="62" y1="36" x2="80" y2="36" strokeWidth="3.5" />
          <line x1="62" y1="60" x2="80" y2="60" strokeWidth="3.5" />
          <path d="M78 36c12-10 22-8 24-2-8 6-16 6-24 2z" fill={TEAL} />
          <path d="M64 56c-12-10-22-8-24-2 8 6 16 6 24 2z" fill={TEAL} />
          <path d="M116 86l4-20m6 20v-26m6 26l6-18" fill="none" stroke={TEAL} strokeWidth="4" />
        </>
      );
    case "thunder":
      return (
        <>
          <path d="M40 50c-12 0-16-14-6-22 2-14 22-18 32-8 8-10 28-8 32 6 12 2 14 24-2 24z" fill="#cbd5e1" />
          <polygon points="72,48 56,70 68,70 62,88 86,62 72,62" fill={SUN} />
          <path d="M116 42a16 16 0 0 1 0 22M128 34a26 26 0 0 1 0 38" fill="none" stroke={CORAL} strokeWidth="4" />
          <circle cx="106" cy="53" r="4" fill={INK} stroke="none" />
        </>
      );
    case "strawberry":
      return (
        <>
          <path d="M90 84c-26-8-34-34-22-48 10-12 34-12 44 0 12 14 4 40-22 48z" fill={CORAL} />
          <path d="M90 26c-10-8-22-2-18 8 6-2 12 0 18 4 6-4 12-6 18-4 4-10-8-16-18-8z" fill={TEAL} />
          {[76, 90, 104, 83, 97, 90].map((x, i) => (
            <ellipse key={i} cx={x} cy={i < 3 ? 46 : i < 5 ? 60 : 72} rx="2.4" ry="3.8" fill={SUN} stroke="none" />
          ))}
        </>
      );
    case "spider":
      return (
        <>
          <circle cx="90" cy="52" r="16" fill="#19345f" />
          <circle cx="90" cy="36" r="10" fill="#19345f" />
          <path d="M74 44l-24-12M74 52l-28-2M74 58l-26 10M78 64l-20 18" fill="none" strokeWidth="3.5" />
          <path d="M106 44l24-12M106 52l28-2M106 58l26 10M102 64l20 18" fill="none" strokeWidth="3.5" />
          <circle cx="86" cy="34" r="2.2" fill="#fff" stroke="none" />
          <circle cx="94" cy="34" r="2.2" fill="#fff" stroke="none" />
        </>
      );
    case "space":
      return (
        <>
          <rect x="14" y="14" width="152" height="72" rx="12" fill="#19345f" />
          <circle cx="42" cy="34" r="2" fill="#fff" stroke="none" />
          <circle cx="140" cy="28" r="2.5" fill="#fff" stroke="none" />
          <circle cx="150" cy="64" r="2" fill="#fff" stroke="none" />
          <circle cx="72" cy="52" r="16" fill={SKY} />
          <ellipse cx="72" cy="52" rx="28" ry="6" fill="none" stroke={SUN} strokeWidth="3.5" />
          <path d="M116 42a12 12 0 0 1 0 18" fill="none" stroke={CORAL} strokeWidth="3" />
          <line x1="108" y1="36" x2="132" y2="66" stroke={CORAL} strokeWidth="4" />
        </>
      );
    case "tongue":
      return (
        <>
          <path d="M46 36h88c0 34-18 52-44 52S46 70 46 36z" fill="#19345f" />
          <path d="M68 50h44v22c0 16-44 16-44 0z" fill={CORAL} />
          <line x1="90" y1="50" x2="90" y2="74" stroke="#c81e3a" strokeWidth="3" />
          <path d="M126 30q0-8 5-12 5 4 5 12a5 5 0 0 1-10 0z" fill={SKY} />
        </>
      );
    case "honey":
      return (
        <>
          <rect x="60" y="34" width="60" height="50" rx="16" fill={SUN} />
          <rect x="66" y="20" width="48" height="16" rx="6" fill={CORAL} />
          <path d="M64 46c10 10 16-4 26 6s16-4 26 6" fill="none" stroke="#ff9f43" strokeWidth="4" />
          <circle cx="136" cy="56" r="6" fill={SUN} />
          <path d="M44 40v18m-9-9h18" stroke={TEAL} strokeWidth="3.5" />
        </>
      );
    case "rainbow":
      return (
        <>
          <circle cx="34" cy="50" r="14" fill={SUN} />
          <path d="M84 78a44 44 0 0 1 88 0" fill="none" stroke={CORAL} strokeWidth="7" />
          <path d="M94 78a34 34 0 0 1 68 0" fill="none" stroke={SUN} strokeWidth="7" />
          <path d="M104 78a24 24 0 0 1 48 0" fill="none" stroke={TEAL} strokeWidth="7" />
          <circle cx="72" cy="54" r="6" fill={SKIN} />
          <line x1="72" y1="60" x2="72" y2="78" strokeWidth="3.5" />
        </>
      );
    case "octopus":
      return (
        <>
          <circle cx="90" cy="40" r="22" fill={CORAL} />
          <circle cx="82" cy="40" r="3" fill={INK} stroke="none" />
          <circle cx="98" cy="40" r="3" fill={INK} stroke="none" />
          <path d="M70 56c-12 6-16 18-8 24M80 60c-6 10-4 20 2 24M100 60c6 10 4 20-2 24M110 56c12 6 16 18 8 24" fill="none" stroke={CORAL} strokeWidth="6" />
          <path d="M140 52q0-12 8-18 8 6 8 18a8 8 0 0 1-16 0z" fill={SKY} />
        </>
      );
    case "sunflower":
      return (
        <>
          <line x1="90" y1="54" x2="90" y2="88" stroke={TEAL} strokeWidth="6" />
          <circle cx="90" cy="44" r="26" fill={SUN} />
          <circle cx="90" cy="44" r="14" fill="#9c6644" />
          <circle cx="34" cy="28" r="12" fill={SUN} />
          <path d="M52 32l12 6" stroke={CORAL} strokeWidth="3.5" />
        </>
      );
    case "diamond":
      return (
        <>
          <polygon points="56,28 84,28 96,46 70,80 44,46" fill={SKY} />
          <line x1="44" y1="46" x2="96" y2="46" strokeWidth="2.8" />
          <text x="108" y="56" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK} stroke="none">=</text>
          <rect x="122" y="24" width="16" height="44" rx="3" fill={SUN} />
          <polygon points="122,68 138,68 130,84" fill={SKIN} />
          <polygon points="127,78 133,78 130,84" fill={INK} stroke="none" />
        </>
      );
    case "bat":
      return (
        <>
          <path d="M24 54c16-24 38-24 52-4 14-20 36-20 52 4-16 0-24 10-32 16-6-8-14-8-20 0-6-8-14-8-20 0-8-6-16-16-32-16z" fill="#19345f" />
          <circle cx="76" cy="50" r="12" fill="#19345f" />
          <polygon points="68,40 72,30 76,40" fill="#19345f" />
          <polygon points="76,40 80,30 84,40" fill="#19345f" />
          <circle cx="72" cy="48" r="2" fill={SUN} stroke="none" />
          <circle cx="80" cy="48" r="2" fill={SUN} stroke="none" />
        </>
      );
    case "shadow":
      return (
        <>
          <circle cx="90" cy="22" r="12" fill={SUN} />
          <circle cx="90" cy="46" r="8" fill={SKIN} />
          <line x1="90" y1="54" x2="90" y2="74" strokeWidth="4" />
          <ellipse cx="90" cy="80" rx="18" ry="6" fill="#4e567e" stroke="none" />
        </>
      );
    case "elephant":
      return (
        <>
          <rect x="46" y="34" width="66" height="40" rx="18" fill="#cbd5e1" />
          <circle cx="118" cy="46" r="18" fill="#cbd5e1" />
          <ellipse cx="102" cy="48" rx="12" ry="16" fill="#94a3b8" />
          <path d="M134 50c12 4 14 20 2 24" fill="none" stroke="#cbd5e1" strokeWidth="10" />
          <line x1="58" y1="74" x2="58" y2="86" strokeWidth="8" stroke="#94a3b8" />
          <line x1="96" y1="74" x2="96" y2="86" strokeWidth="8" stroke="#94a3b8" />
          <circle cx="122" cy="42" r="2.2" fill={INK} stroke="none" />
        </>
      );
    case "ocean":
      return (
        <>
          <path d="M16 56q18-14 36 0t36 0 36 0 36 0v30H16z" fill={SKY} />
          <path d="M16 42q18-14 36 0t36 0 36 0 36 0" fill="none" stroke={TEAL} strokeWidth="4" />
          <rect x="74" y="20" width="32" height="26" rx="6" fill="#fff" />
          <rect x="80" y="14" width="20" height="8" rx="3" fill={CORAL} />
          <circle cx="84" cy="34" r="2" fill={INK} stroke="none" />
          <circle cx="96" cy="34" r="2" fill={INK} stroke="none" />
        </>
      );
    case "mirror":
      return (
        <>
          <rect x="66" y="16" width="48" height="68" rx="10" fill={SKY} />
          <line x1="76" y1="26" x2="90" y2="40" stroke="#fff" strokeWidth="4" />
          <circle cx="42" cy="42" r="10" fill={SKIN} />
          <path d="M42 52v24M42 60l16-14" fill="none" strokeWidth="4" />
          <circle cx="138" cy="42" r="10" fill={SKIN} opacity="0.7" />
          <path d="M138 52v24M138 60l-16-14" fill="none" strokeWidth="4" opacity="0.7" />
        </>
      );
    default:
      return <text x="90" y="62" textAnchor="middle" fontSize="38" fontWeight="700" fill={TEAL} stroke="none">?</text>;
  }
}

export default function HintArt({ name, label }) {
  return (
    <motion.div
      className="hint-box"
      initial={{ scale: 0.88, opacity: 0, y: 8 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
    >
      <span className="hint-tag">{label}</span>
      <motion.svg
        className="hint-svg"
        viewBox="0 0 180 100"
        aria-hidden="true"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <g stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <Art name={name} />
        </g>
      </motion.svg>
    </motion.div>
  );
}
