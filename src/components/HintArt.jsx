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
    case "whale":
      return (
        <>
          <path d="M26 62c0-22 28-32 62-28 24 2 44 12 46 28H26z" fill="#3b82f6" />
          <path d="M130 58l24-18-4 22 10 12-30-6" fill="#3b82f6" />
          <path d="M26 62h92c-8 14-84 14-92 0z" fill="#fff" />
          <circle cx="52" cy="52" r="3" fill={INK} stroke="none" />
          <path d="M58 26q-4-12-14-12M62 26q4-12 14-12" fill="none" stroke={SKY} strokeWidth="4" />
        </>
      );
    case "banana":
      return (
        <>
          <path d="M48 76c34 4 72-18 82-54-16 20-46 38-78 40-10 0-12 12-4 14z" fill={SUN} />
          <rect x="124" y="16" width="9" height="10" rx="2" fill="#9c6644" />
          <circle cx="52" cy="36" r="12" fill={CORAL} opacity="0.45" />
          <line x1="40" y1="24" x2="64" y2="48" stroke={CORAL} strokeWidth="3.5" />
        </>
      );
    case "chameleon":
      return (
        <>
          <path d="M42 62c12-26 48-28 68-14 14-6 26 2 24 14H42z" fill={MINT} />
          <path d="M42 62c-16 0-18-24-2-24 10 0 10 12 2 14" fill="none" stroke={TEAL} strokeWidth="6" />
          <circle cx="122" cy="50" r="6" fill={SUN} />
          <circle cx="123" cy="50" r="2.2" fill={INK} stroke="none" />
          <path d="M62 32l8-10 8 10" fill={CORAL} stroke="none" />
          <path d="M84 30l8-10 8 10" fill={SUN} stroke="none" />
        </>
      );
    case "koala":
      return (
        <>
          <circle cx="62" cy="40" r="14" fill="#cbd5e1" />
          <circle cx="118" cy="40" r="14" fill="#cbd5e1" />
          <circle cx="90" cy="52" r="24" fill="#cbd5e1" />
          <ellipse cx="90" cy="56" rx="7" ry="10" fill="#19345f" />
          <circle cx="78" cy="48" r="2.5" fill={INK} stroke="none" />
          <circle cx="102" cy="48" r="2.5" fill={INK} stroke="none" />
          <path d="M134 68c0-18 16-24 22-18-2 16-12 22-22 18z" fill={TEAL} />
        </>
      );
    case "ostrich":
      return (
        <>
          <ellipse cx="86" cy="60" rx="22" ry="16" fill="#19345f" />
          <path d="M98 52c4-14 6-26 6-34" fill="none" stroke={SKIN} strokeWidth="6" />
          <circle cx="104" cy="18" r="7" fill={SKIN} />
          <polygon points="111,16 122,19 111,22" fill={SUN} />
          <path d="M80 74l-6 18M94 74l8 18" fill="none" stroke={SKIN} strokeWidth="4" />
        </>
      );
    case "shark":
      return (
        <>
          <path d="M24 62c18-22 72-24 108-2-18 18-76 22-108 2z" fill="#94a3b8" />
          <polygon points="74,40 94,16 98,42" fill="#94a3b8" />
          <polygon points="128,58 152,38 144,60 156,78 128,62" fill="#94a3b8" />
          <circle cx="52" cy="54" r="3" fill={INK} stroke="none" />
          <line x1="16" y1="74" x2="164" y2="74" stroke={SKY} strokeWidth="4" strokeDasharray="6 5" />
        </>
      );
    case "oxygen":
      return (
        <>
          <circle cx="62" cy="48" r="24" fill={SKY} />
          <text x="62" y="56" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK} stroke="none">N₂</text>
          <circle cx="118" cy="56" r="16" fill={MINT} />
          <text x="118" y="62" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} stroke="none">O₂</text>
          <circle cx="148" cy="36" r="9" fill="#fff3c4" />
        </>
      );
    case "heart":
      return (
        <>
          <path d="M90 80C60 58 46 40 58 24c10-12 26-8 32 6 6-14 22-18 32-6 12 16-2 34-32 56z" fill={CORAL} />
          <path d="M28 54h28l8-16 10 30 10-20 8 6h60" fill="none" stroke={INK} strokeWidth="3.5" />
        </>
      );
    case "moon":
      return (
        <>
          <rect x="14" y="14" width="152" height="72" rx="12" fill="#19345f" />
          <circle cx="44" cy="50" r="14" fill={SUN} />
          <path d="M62 50h46" stroke={SUN} strokeWidth="3.5" strokeDasharray="5 4" />
          <polygon points="112,50 102,43 102,57" fill={SUN} stroke="none" />
          <circle cx="136" cy="50" r="16" fill="#e2e8f0" />
        </>
      );
    case "sahara":
      return (
        <>
          <circle cx="134" cy="28" r="14" fill={SUN} />
          <path d="M16 80q44-44 88 0" fill="#ffd98c" />
          <path d="M72 80q46-36 92 0" fill="#ffbe76" />
          <path d="M44 66v-22M44 54h-8v-8M44 50h8v-10" fill="none" stroke={TEAL} strokeWidth="4.5" />
        </>
      );
    case "everest":
      return (
        <>
          <polygon points="24,84 90,18 156,84" fill="#94a3b8" />
          <polygon points="68,40 90,18 112,40 100,48 90,40 80,48" fill="#fff" />
          <polygon points="90,18 90,8 106,13 90,18" fill={CORAL} />
        </>
      );
    case "amazon":
      return (
        <>
          <rect x="44" y="54" width="12" height="32" fill="#9c6644" />
          <circle cx="50" cy="40" r="22" fill={TEAL} />
          <rect x="90" y="48" width="14" height="38" fill="#9c6644" />
          <circle cx="97" cy="34" r="26" fill={MINT} />
          <rect x="132" y="58" width="10" height="28" fill="#9c6644" />
          <circle cx="137" cy="44" r="18" fill={TEAL} />
        </>
      );
    case "japan":
      return (
        <>
          <rect x="34" y="20" width="112" height="62" rx="8" fill="#fff" />
          <circle cx="90" cy="51" r="18" fill={CORAL} />
          <line x1="34" y1="20" x2="34" y2="88" strokeWidth="5" />
        </>
      );
    case "compass":
      return (
        <>
          <circle cx="90" cy="50" r="32" fill="#fff" />
          <polygon points="90,22 99,50 81,50" fill={CORAL} />
          <polygon points="90,78 99,50 81,50" fill="#cbd5e1" />
          <text x="90" y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill={CORAL} stroke="none">N</text>
        </>
      );
    case "thermometer":
      return (
        <>
          <rect x="82" y="14" width="16" height="52" rx="8" fill="#fff" />
          <circle cx="90" cy="70" r="14" fill={CORAL} />
          <rect x="86" y="34" width="8" height="34" fill={CORAL} stroke="none" />
          <line x1="104" y1="28" x2="114" y2="28" strokeWidth="3" />
          <line x1="104" y1="42" x2="114" y2="42" strokeWidth="3" />
          <line x1="104" y1="56" x2="114" y2="56" strokeWidth="3" />
        </>
      );
    case "magnet":
      return (
        <>
          <path d="M52 24v34a26 26 0 0 0 52 0V24h-16v34a10 10 0 0 1-20 0V24z" fill={CORAL} />
          <rect x="52" y="24" width="16" height="14" fill="#cbd5e1" />
          <rect x="88" y="24" width="16" height="14" fill={SKY} />
          <text x="60" y="35" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} stroke="none">N</text>
          <text x="96" y="35" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} stroke="none">S</text>
          <path d="M122 46l12-6v12zM136 46h16" stroke={TEAL} fill={TEAL} strokeWidth="3" />
        </>
      );
    case "iceberg":
      return (
        <>
          <polygon points="74,40 90,14 108,40" fill="#fff" />
          <rect x="14" y="40" width="152" height="48" rx="8" fill={SKY} opacity="0.65" stroke="none" />
          <line x1="14" y1="40" x2="166" y2="40" stroke={TEAL} strokeWidth="4" />
          <polygon points="56,42 126,42 110,82 70,82" fill="#e0f2fe" strokeDasharray="5 3" />
        </>
      );
    case "cloud":
      return (
        <>
          <path d="M44 58h92c14 0 22-8 22-18 0-10-8-18-18-18-4-12-16-18-28-14-8-10-26-8-32 4-12-2-22 8-22 20-12 2-18 14-14 26z" fill="#fff" />
          <path d="M66 72q0-8 4-12 4 4 4 12a4 4 0 0 1-8 0z" fill={SKY} />
          <path d="M90 80q0-8 4-12 4 4 4 12a4 4 0 0 1-8 0z" fill={SKY} />
          <path d="M114 72q0-8 4-12 4 4 4 12a4 4 0 0 1-8 0z" fill={SKY} />
        </>
      );
    case "bee":
      return (
        <>
          <ellipse cx="82" cy="36" rx="14" ry="10" fill={SKY} opacity="0.8" transform="rotate(-18 82 36)" />
          <ellipse cx="98" cy="36" rx="14" ry="10" fill={SKY} opacity="0.8" transform="rotate(18 98 36)" />
          <ellipse cx="90" cy="56" rx="28" ry="18" fill={SUN} />
          <line x1="80" y1="39" x2="80" y2="73" strokeWidth="6" />
          <line x1="98" y1="39" x2="98" y2="73" strokeWidth="6" />
          <circle cx="68" cy="52" r="2.5" fill={INK} stroke="none" />
        </>
      );
    case "snail":
      return (
        <>
          <path d="M40 72h86c10 0 16-6 14-14-2-6-10-8-16-4H40z" fill="#ffd9a0" />
          <circle cx="80" cy="48" r="24" fill="#ff9f43" />
          <path d="M80 48c-6 0-8-6-2-10 8-6 16 2 12 12-4 10-20 12-24 0" fill="none" strokeWidth="3.5" />
          <line x1="132" y1="54" x2="140" y2="38" strokeWidth="3" />
          <circle cx="140" cy="36" r="3" fill={INK} stroke="none" />
        </>
      );
    case "frog_skin":
      return (
        <>
          <ellipse cx="90" cy="58" rx="34" ry="22" fill={MINT} />
          <circle cx="70" cy="38" r="10" fill={MINT} />
          <circle cx="110" cy="38" r="10" fill={MINT} />
          <circle cx="70" cy="38" r="3.5" fill={INK} stroke="none" />
          <circle cx="110" cy="38" r="3.5" fill={INK} stroke="none" />
          <circle cx="44" cy="42" r="5" fill={SKY} />
          <circle cx="136" cy="46" r="6" fill={SKY} />
        </>
      );
    case "owl":
      return (
        <>
          <ellipse cx="90" cy="56" rx="28" ry="30" fill="#b57c4b" />
          <circle cx="78" cy="44" r="11" fill="#fff" />
          <circle cx="102" cy="44" r="11" fill="#fff" />
          <circle cx="78" cy="44" r="4.5" fill={INK} stroke="none" />
          <circle cx="102" cy="44" r="4.5" fill={INK} stroke="none" />
          <polygon points="86,52 94,52 90,62" fill={SUN} />
        </>
      );
    case "penguin_swim":
      return (
        <>
          <rect x="14" y="14" width="152" height="72" rx="12" fill={SKY} opacity="0.65" />
          <ellipse cx="90" cy="50" rx="34" ry="18" fill="#19345f" />
          <ellipse cx="90" cy="56" rx="22" ry="9" fill="#fff" stroke="none" />
          <polygon points="56,50 42,46 56,56" fill={SUN} />
          <circle cx="68" cy="44" r="3" fill="#fff" stroke="none" />
        </>
      );
    case "giraffe":
      return (
        <>
          <rect x="84" y="22" width="14" height="58" rx="6" fill={SUN} />
          <ellipse cx="98" cy="22" rx="14" ry="9" fill={SUN} />
          <circle cx="91" cy="40" r="4" fill="#b57c4b" stroke="none" />
          <circle cx="90" cy="58" r="4.5" fill="#b57c4b" stroke="none" />
          <circle cx="104" cy="20" r="2.2" fill={INK} stroke="none" />
          <line x1="78" y1="82" x2="108" y2="82" strokeWidth="4" />
        </>
      );
    case "zebra":
      return (
        <>
          <rect x="44" y="26" width="92" height="48" rx="20" fill="#fff" />
          <line x1="64" y1="28" x2="64" y2="72" strokeWidth="7" />
          <line x1="84" y1="28" x2="84" y2="72" strokeWidth="7" />
          <line x1="104" y1="28" x2="104" y2="72" strokeWidth="7" />
          <line x1="122" y1="30" x2="122" y2="70" strokeWidth="6" />
        </>
      );
    case "apple":
      return (
        <>
          <circle cx="90" cy="58" r="26" fill={CORAL} />
          <line x1="90" y1="32" x2="94" y2="18" stroke="#9c6644" strokeWidth="5" />
          <path d="M94 24c10-8 20-4 20 2-8 6-16 4-20-2z" fill={TEAL} />
          <path d="M40 20v24" stroke={INK} strokeWidth="3.5" strokeDasharray="4 4" />
          <polygon points="40,52 34,42 46,42" fill={INK} stroke="none" />
        </>
      );
    case "coconut":
      return (
        <>
          <circle cx="90" cy="48" r="24" fill="#9c6644" />
          <circle cx="82" cy="42" r="3" fill={INK} stroke="none" />
          <circle cx="96" cy="42" r="3" fill={INK} stroke="none" />
          <circle cx="89" cy="52" r="3" fill={INK} stroke="none" />
          <path d="M22 70q22-14 44 0t44 0 44 0" fill="none" stroke={TEAL} strokeWidth="4.5" />
        </>
      );
    case "onion":
      return (
        <>
          <path d="M90 18c-4 14-28 24-28 44a28 28 0 0 0 56 0c0-20-24-30-28-44z" fill="#e9d5ff" />
          <path d="M138 42q0-10 6-16 6 6 6 16a6 6 0 0 1-12 0z" fill={SKY} />
          <path d="M36 52q0-10 6-16 6 6 6 16a6 6 0 0 1-12 0z" fill={SKY} />
        </>
      );
    case "coffee":
      return (
        <>
          <circle cx="58" cy="50" r="18" fill={CORAL} />
          <text x="90" y="56" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK} stroke="none">→</text>
          <ellipse cx="126" cy="50" rx="16" ry="22" fill="#6f4e37" />
          <path d="M126 30q-6 10 0 20t0 20" fill="none" stroke="#fff" strokeWidth="2.5" />
        </>
      );
    case "popcorn":
      return (
        <>
          <polygon points="62,48 118,48 110,86 70,86" fill={CORAL} />
          <line x1="78" y1="48" x2="82" y2="86" stroke="#fff" strokeWidth="5" />
          <line x1="98" y1="48" x2="98" y2="86" stroke="#fff" strokeWidth="5" />
          <circle cx="72" cy="40" r="11" fill="#fff3c4" />
          <circle cx="90" cy="34" r="13" fill="#fff" />
          <circle cx="108" cy="40" r="11" fill="#fff3c4" />
        </>
      );
    case "ear":
      return (
        <>
          <path d="M72 28c26-14 48 6 42 32-4 18-16 26-26 22-8-4-6-16 2-18 8-2 12-10 10-18-2-10-14-12-20-6" fill={SKIN} />
          <path d="M40 36a18 18 0 0 0 0 32" fill="none" stroke={TEAL} strokeWidth="4" />
        </>
      );
    case "skin":
      return (
        <>
          <circle cx="90" cy="50" r="28" fill={SKIN} />
          <circle cx="90" cy="50" r="36" fill="none" stroke={CORAL} strokeWidth="4" strokeDasharray="6 4" />
          <circle cx="80" cy="46" r="3" fill={INK} stroke="none" />
          <circle cx="100" cy="46" r="3" fill={INK} stroke="none" />
          <path d="M80 60q10 8 20 0" fill="none" strokeWidth="3.5" />
        </>
      );
    case "sleep":
      return (
        <>
          <rect x="14" y="14" width="152" height="72" rx="12" fill="#19345f" />
          <path d="M56 58c-8-14 2-24 12-22 4-10 20-10 22-2 6-8 20-6 22 4 10 0 16 10 10 20z" fill="#ff8fa3" />
          <text x="128" y="34" fontSize="14" fontWeight="700" fill={SUN} stroke="none">Z</text>
          <text x="140" y="24" fontSize="11" fontWeight="700" fill={SUN} stroke="none">z</text>
        </>
      );
    case "earth_spin":
      return (
        <>
          <circle cx="90" cy="50" r="28" fill={SKY} />
          <path d="M90 22a28 28 0 0 1 0 56z" fill="#19345f" />
          <circle cx="34" cy="50" r="14" fill={SUN} />
          <path d="M72 86q18 8 36 0" fill="none" stroke={CORAL} strokeWidth="3.5" />
        </>
      );
    case "season":
      return (
        <>
          <line x1="76" y1="86" x2="104" y2="14" stroke={CORAL} strokeWidth="4" strokeDasharray="5 4" />
          <circle cx="90" cy="50" r="24" fill={MINT} />
          <circle cx="32" cy="30" r="10" fill={SUN} />
          <circle cx="148" cy="70" r="10" fill={SKY} />
        </>
      );
    case "volcano":
      return (
        <>
          <polygon points="28,84 74,32 106,32 152,84" fill="#64748b" />
          <path d="M78 32c4-14 20-14 24 0 6 12-4 20 8 30H70c10-12 4-18 8-30z" fill={CORAL} />
          <circle cx="90" cy="14" r="7" fill={SUN} />
        </>
      );
    case "lightning_rod":
      return (
        <>
          <rect x="64" y="42" width="52" height="44" rx="4" fill="#cbd5e1" />
          <line x1="90" y1="42" x2="90" y2="14" strokeWidth="5" />
          <polygon points="122,16 108,34 118,34 112,50 132,30 120,30" fill={SUN} />
        </>
      );
    case "bicycle":
      return (
        <>
          <circle cx="52" cy="64" r="18" fill="none" strokeWidth="5" />
          <circle cx="128" cy="64" r="18" fill="none" strokeWidth="5" />
          <path d="M52 64l30-26h32l14 26M82 38l10 26H52" fill="none" stroke={TEAL} strokeWidth="5" />
          <line x1="74" y1="34" x2="90" y2="34" strokeWidth="5" />
        </>
      );
    case "books":
      return (
        <>
          <rect x="38" y="28" width="22" height="54" rx="4" fill={CORAL} />
          <rect x="62" y="20" width="24" height="62" rx="4" fill={SUN} />
          <rect x="88" y="32" width="22" height="50" rx="4" fill={TEAL} />
          <rect x="112" y="24" width="24" height="58" rx="4" fill={SKY} />
        </>
      );
    case "rainbow_drop":
      return (
        <>
          <path d="M56 64q0-24 14-36 14 12 14 36a14 14 0 0 1-28 0z" fill={SKY} />
          <line x1="20" y1="44" x2="56" y2="50" stroke={SUN} strokeWidth="5" />
          <line x1="84" y1="46" x2="156" y2="32" stroke={CORAL} strokeWidth="5" />
          <line x1="84" y1="52" x2="156" y2="50" stroke={SUN} strokeWidth="5" />
          <line x1="84" y1="58" x2="156" y2="68" stroke={TEAL} strokeWidth="5" />
        </>
      );
    case "math":
      return (
        <>
          <rect x="38" y="18" width="104" height="68" rx="12" fill="#fff" />
          <text x="90" y="48" textAnchor="middle" fontSize="22" fontWeight="700" fill={TEAL} stroke="none">12+7</text>
          <text x="90" y="74" textAnchor="middle" fontSize="18" fontWeight="700" fill={CORAL} stroke="none">= ?</text>
        </>
      );
    case "logic":
      return (
        <>
          <circle cx="58" cy="50" r="20" fill={SKY} />
          <circle cx="122" cy="50" r="20" fill={SUN} />
          <path d="M78 50h24" strokeWidth="5" />
          <text x="58" y="56" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK} stroke="none">A</text>
          <text x="122" y="56" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK} stroke="none">B</text>
        </>
      );
    case "pattern":
      return (
        <>
          <circle cx="36" cy="50" r="12" fill={CORAL} />
          <rect x="62" y="38" width="24" height="24" rx="4" fill={SUN} />
          <circle cx="108" cy="50" r="12" fill={CORAL} />
          <rect x="134" y="38" width="24" height="24" rx="4" fill={TEAL} />
        </>
      );
    case "clock":
      return (
        <>
          <circle cx="90" cy="52" r="30" fill="#fff" />
          <circle cx="90" cy="52" r="3.5" fill={INK} stroke="none" />
          <line x1="90" y1="52" x2="90" y2="32" strokeWidth="4" />
          <line x1="90" y1="52" x2="108" y2="60" stroke={CORAL} strokeWidth="4" />
        </>
      );
    default:
      return String(name || "").startsWith("gk_")
        ? (
          <>
            <circle cx="90" cy="50" r="26" fill={SKY} />
            <ellipse cx="90" cy="50" rx="12" ry="26" fill="none" />
            <path d="M64 50h52M70 36h40M70 64h40" fill="none" />
          </>
        )
        : <text x="90" y="62" textAnchor="middle" fontSize="38" fontWeight="700" fill={TEAL} stroke="none">?</text>;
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
