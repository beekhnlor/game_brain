// ภาพคำใบ้สไตล์การ์ตูนเข้าชุดกับ Head.jsx (viewBox 0 0 180 100)
const INK = "#1c2456";
const SUN = "#ffcf33";
const CORAL = "#ff6b7a";
const TEAL = "#19a7a0";
const MINT = "#8fe3c0";
const SKY = "#bce8f7";
const SKIN = "#ffd0ad";

function Art({ name }) {
  switch (name) {
    case "months":
      return (
        <>
          <rect x="28" y="22" width="46" height="58" rx="6" fill="#fff3c4" transform="rotate(-8 51 51)" />
          <rect x="106" y="22" width="46" height="58" rx="6" fill="#bce8f7" transform="rotate(8 129 51)" />
          <rect x="64" y="16" width="52" height="66" rx="8" fill="#fff" />
          <rect x="64" y="16" width="52" height="18" rx="8" fill={CORAL} />
          <line x1="64" y1="34" x2="116" y2="34" />
          <text x="90" y="66" textAnchor="middle" fontSize="26" fontWeight="700" fill={INK} stroke="none">28</text>
          <text x="44" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} stroke="none">?</text>
          <text x="136" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} stroke="none">?</text>
        </>
      );
    case "rooster":
      return (
        <>
          <polygon points="20,86 90,46 160,86" fill={CORAL} />
          <path d="M74 44c0-16 14-24 24-16 8 6 12 2 14 8-2 10-8 16-20 16H74z" fill="#fff" />
          <path d="M88 26c-2-10 6-12 8-4 2-8 10-6 8 4" fill={CORAL} />
          <polygon points="112,35 122,38 112,42" fill={SUN} />
          <circle cx="101" cy="34" r="2.5" fill={INK} stroke="none" />
          <ellipse cx="48" cy="40" rx="9" ry="12" fill="#fff" strokeDasharray="4 4" />
          <text x="48" y="45" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK} stroke="none">?</text>
        </>
      );
    case "scale":
      return (
        <>
          <polygon points="90,56 76,86 104,86" fill={TEAL} />
          <line x1="34" y1="54" x2="146" y2="54" strokeWidth="6" />
          <rect x="34" y="26" width="34" height="28" rx="4" fill="#6b779c" />
          <text x="51" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" stroke="none">1 kg</text>
          <path d="M114 54c-8 0-12-8-6-14-4-10 8-16 16-10 8-6 20 0 16 10 6 6 2 14-6 14z" fill="#fff" />
          <text x="128" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} stroke="none">1 kg</text>
          <text x="90" y="34" textAnchor="middle" fontSize="20" fontWeight="700" fill={TEAL} stroke="none">=</text>
        </>
      );
    case "race":
      return (
        <>
          <rect x="14" y="66" width="152" height="18" rx="6" fill="#ffd9a0" />
          <circle cx="132" cy="30" r="9" fill={SKIN} />
          <path d="M132 39v16l10 11M132 55l-10 11M122 46l20-4" fill="none" />
          <text x="132" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill={CORAL} stroke="none">#1</text>
          <circle cx="88" cy="30" r="9" fill={SKIN} />
          <path d="M88 39v16l10 11M88 55l-10 11M78 46l20-4" fill="none" />
          <text x="88" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} stroke="none">#2</text>
          <circle cx="44" cy="30" r="9" fill={MINT} />
          <path d="M44 39v16l10 11M44 55l-10 11M34 46l20-4" fill="none" />
          <path d="M56 38q18-16 36-4" fill="none" stroke={TEAL} strokeDasharray="4 3" />
          <polygon points="94,36 86,36 90,29" fill={TEAL} stroke="none" />
        </>
      );
    case "family3":
      return (
        <>
          <circle cx="38" cy="54" r="20" fill={SKY} />
          <circle cx="90" cy="54" r="20" fill={MINT} />
          <circle cx="142" cy="54" r="20" fill={CORAL} />
          <text x="38" y="60" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK} stroke="none">1</text>
          <text x="90" y="60" textAnchor="middle" fontSize="18" fontWeight="700" fill={INK} stroke="none">2</text>
          <text x="142" y="60" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff" stroke="none">?</text>
          <rect x="48" y="12" width="84" height="20" rx="10" fill="#fff" />
          <text x="90" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} stroke="none">ลูก 3 คน</text>
        </>
      );
    case "oranges":
      return (
        <>
          <circle cx="36" cy="58" r="14" fill="#ff9f43" />
          <circle cx="66" cy="58" r="14" fill="#ff9f43" />
          <circle cx="51" cy="34" r="14" fill="#ff9f43" />
          <rect x="100" y="22" width="66" height="62" rx="14" fill="#fff3c4" strokeDasharray="5 4" />
          <circle cx="120" cy="56" r="13" fill="#ff9f43" />
          <circle cx="148" cy="56" r="13" fill="#ff9f43" />
          <path d="M84 44h22" stroke={TEAL} strokeWidth="4" />
          <polygon points="108,44 100,38 100,50" fill={TEAL} stroke="none" />
          <text x="133" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} stroke="none">คุณหยิบ</text>
        </>
      );
    case "pills":
      return (
        <>
          <rect x="18" y="42" width="32" height="18" rx="9" fill={CORAL} />
          <rect x="74" y="42" width="32" height="18" rx="9" fill={SUN} />
          <rect x="130" y="42" width="32" height="18" rx="9" fill={MINT} />
          <line x1="34" y1="42" x2="34" y2="60" />
          <line x1="90" y1="42" x2="90" y2="60" />
          <line x1="146" y1="42" x2="146" y2="60" />
          <path d="M52 34q11-12 22 0" fill="none" stroke={TEAL} />
          <path d="M108 34q11-12 22 0" fill="none" stroke={TEAL} />
          <text x="63" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} stroke="none">30m</text>
          <text x="119" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} stroke="none">30m</text>
          <text x="90" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} stroke="none">กี่ช่องว่าง?</text>
        </>
      );
    case "math":
      return (
        <>
          <rect x="18" y="26" width="38" height="48" rx="10" fill={SUN} />
          <text x="37" y="58" textAnchor="middle" fontSize="24" fontWeight="700" fill={INK} stroke="none">5</text>
          <text x="68" y="58" textAnchor="middle" fontSize="24" fontWeight="700" fill={INK} stroke="none">+</text>
          <rect x="80" y="22" width="84" height="56" rx="12" fill={SKY} stroke={TEAL} strokeWidth="4" />
          <text x="122" y="58" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK} stroke="none">5 × 0</text>
        </>
      );
    case "train":
      return (
        <>
          <line x1="14" y1="18" x2="166" y2="18" strokeWidth="3" />
          <line x1="68" y1="18" x2="80" y2="34" strokeWidth="3" />
          <rect x="34" y="34" width="112" height="40" rx="12" fill={TEAL} />
          <rect x="46" y="44" width="22" height="16" rx="4" fill={SKY} />
          <rect x="76" y="44" width="22" height="16" rx="4" fill={SKY} />
          <rect x="106" y="44" width="28" height="16" rx="4" fill={SKY} />
          <polygon points="154,28 144,44 152,44 146,58 164,39 154,39" fill={SUN} />
          <line x1="16" y1="80" x2="164" y2="80" strokeWidth="4" />
        </>
      );
    case "match":
      return (
        <>
          <rect x="14" y="14" width="152" height="72" rx="12" fill="#19345f" />
          <line x1="48" y1="76" x2="48" y2="42" stroke="#ffd0ad" strokeWidth="6" />
          <path d="M48 22c-10 10-8 22 0 22s10-12 0-22z" fill={SUN} stroke={CORAL} strokeWidth="2" />
          <rect x="88" y="46" width="16" height="28" rx="3" fill="#4f648a" />
          <rect x="118" y="42" width="26" height="32" rx="6" fill="#4f648a" />
          <text x="116" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" stroke="none">มืดสนิท</text>
        </>
      );
    case "frog":
      return (
        <>
          <rect x="54" y="16" width="72" height="70" fill="#fff" />
          <line x1="54" y1="16" x2="54" y2="86" strokeWidth="5" />
          <line x1="126" y1="16" x2="126" y2="86" strokeWidth="5" />
          <ellipse cx="90" cy="64" rx="16" ry="12" fill={MINT} />
          <circle cx="81" cy="52" r="5" fill={MINT} />
          <circle cx="99" cy="52" r="5" fill={MINT} />
          <circle cx="81" cy="52" r="2" fill={INK} stroke="none" />
          <circle cx="99" cy="52" r="2" fill={INK} stroke="none" />
          <path d="M32 72V28" stroke={TEAL} strokeWidth="4" />
          <polygon points="32,22 25,33 39,33" fill={TEAL} stroke="none" />
          <text x="20" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEAL} stroke="none">+3</text>
          <path d="M148 32v34" stroke={CORAL} strokeWidth="4" />
          <polygon points="148,72 141,61 155,61" fill={CORAL} stroke="none" />
          <text x="162" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill={CORAL} stroke="none">-2</text>
        </>
      );
    case "eggs":
      return (
        <>
          {[32, 61, 90, 119, 148].map((x) => (
            <g key={x}>
              <circle cx={x} cy="34" r="10" fill="#fff" />
              <polygon points={`${x + 7},34 ${x + 14},36 ${x + 7},39`} fill={SUN} />
              <circle cx={x + 2} cy="32" r="1.8" fill={INK} stroke="none" />
              <ellipse cx={x} cy="64" rx="8" ry="10" fill="#fff3c4" />
            </g>
          ))}
          <text x="90" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} stroke="none">× 5 วัน</text>
        </>
      );
    case "ducks":
      return (
        <>
          {[42, 90, 138].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="62" rx="16" ry="11" fill={SUN} />
              <circle cx={x + 10} cy="45" r="9" fill={SUN} />
              <polygon points={`${x + 17},44 ${x + 25},47 ${x + 17},50`} fill={CORAL} />
              <circle cx={x + 12} cy="43" r="2" fill={INK} stroke="none" />
            </g>
          ))}
          <path d="M24 82h132" stroke={TEAL} strokeWidth="3" strokeDasharray="6 4" />
        </>
      );
    case "cows":
      return (
        <>
          <rect x="14" y="16" width="152" height="68" rx="12" fill="#e5f7dc" />
          {[32, 56, 80, 104, 128, 150, 44].map((x, i) => (
            <circle key={x + "-" + i} cx={x} cy={i < 6 ? 34 : 62} r="8" fill="#cbd5e1" stroke="#64748b" strokeDasharray="3 2" />
          ))}
          {[78, 108, 138].map((x) => (
            <g key={x}>
              <circle cx={x} cy="62" r="11" fill="#fff" stroke={TEAL} strokeWidth="3" />
              <circle cx={x - 3} cy="59" r="3" fill={INK} stroke="none" />
              <circle cx={x + 4} cy="65" r="2.5" fill={INK} stroke="none" />
            </g>
          ))}
        </>
      );
    case "durian":
      return (
        <>
          <rect x="64" y="52" width="18" height="36" fill="#b57c4b" />
          <circle cx="73" cy="38" r="26" fill={MINT} />
          <polygon points="58,40 62,32 66,40 72,38 68,46 70,54 62,50 54,54 56,46 52,38" fill={SUN} />
          <circle cx="136" cy="48" r="20" fill="#fff" />
          <ellipse cx="136" cy="48" rx="10" ry="12" fill="#ff9f43" />
          <line x1="120" y1="32" x2="152" y2="64" stroke={CORAL} strokeWidth="5" />
        </>
      );
    case "towel":
      return (
        <>
          <line x1="34" y1="22" x2="146" y2="22" strokeWidth="5" />
          <rect x="58" y="22" width="64" height="54" rx="6" fill={SKY} />
          <rect x="58" y="34" width="64" height="10" fill={CORAL} />
          <rect x="58" y="54" width="64" height="10" fill={SUN} />
          <path d="M70 86q0-10 6-14 6 4 6 14a6 6 0 0 1-12 0z" fill={TEAL} />
          <path d="M102 88q0-8 5-12 5 4 5 12a5 5 0 0 1-10 0z" fill={TEAL} />
        </>
      );
    case "night":
      return (
        <>
          <rect x="14" y="14" width="152" height="72" rx="12" fill="#19345f" />
          <path d="M52 28a18 18 0 1 0 16 26 14 14 0 1 1-16-26z" fill={SUN} />
          <circle cx="94" cy="30" r="2.5" fill="#fff" stroke="none" />
          <circle cx="116" cy="24" r="2" fill="#fff" stroke="none" />
          <circle cx="144" cy="32" r="2.5" fill="#fff" stroke="none" />
          <rect x="84" y="42" width="68" height="30" rx="8" fill="#fff" />
          <text x="118" y="63" textAnchor="middle" fontSize="15" fontWeight="700" fill={INK} stroke="none">22:00</text>
        </>
      );
    case "ice":
      return (
        <>
          <polygon points="58,18 122,18 112,86 68,86" fill="#fff" />
          <polygon points="62,38 118,38 112,86 68,86" fill={SKY} />
          <rect x="74" y="26" width="28" height="24" rx="5" fill="#fff" transform="rotate(-10 88 38)" />
          <line x1="34" y1="38" x2="146" y2="38" stroke={CORAL} strokeWidth="3" strokeDasharray="5 4" />
        </>
      );
    case "siblings":
      return (
        <>
          {[28, 60, 92, 124].map((x) => (
            <g key={x}>
              <circle cx={x} cy="52" r="14" fill={SKIN} />
              <path d={`M${x - 14} 48a14 14 0 0 1 28 0`} fill={INK} />
            </g>
          ))}
          <circle cx="154" cy="52" r="13" fill={SKIN} />
          <polygon points="146,36 154,42 146,44" fill={CORAL} />
          <polygon points="162,36 154,42 162,44" fill={CORAL} />
          <text x="76" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} stroke="none">พี่ชาย 4</text>
          <text x="150" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill={CORAL} stroke="none">น้องสาว</text>
        </>
      );
    case "sale":
      return (
        <>
          <rect x="18" y="28" width="60" height="44" rx="8" fill={CORAL} />
          <text x="48" y="56" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff" stroke="none">-50%</text>
          <path d="M82 50h14" stroke={INK} strokeWidth="4" />
          <polygon points="100,50 92,44 92,56" fill={INK} stroke="none" />
          <rect x="104" y="34" width="58" height="32" rx="8" fill={SUN} />
          <text x="133" y="56" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} stroke="none">-50%</text>
        </>
      );
    case "last":
      return (
        <>
          <rect x="14" y="66" width="152" height="16" rx="6" fill="#ffd9a0" />
          <circle cx="130" cy="32" r="9" fill={SKIN} />
          <path d="M130 41v15l9 10M130 56l-9 10" fill="none" />
          <text x="130" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} stroke="none">ก่อนหน้า</text>
          <circle cx="64" cy="32" r="9" fill={CORAL} />
          <path d="M64 41v15l9 10M64 56l-9 10" fill="none" />
          <text x="64" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill={CORAL} stroke="none">คนสุดท้าย</text>
          <text x="28" y="50" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK} stroke="none">?</text>
        </>
      );
    case "fish":
      return (
        <>
          <ellipse cx="90" cy="54" rx="52" ry="34" fill={SKY} />
          <ellipse cx="90" cy="26" rx="34" ry="8" fill="#fff" />
          <ellipse cx="76" cy="54" rx="14" ry="8" fill={CORAL} />
          <polygon points="62,54 50,46 50,62" fill={CORAL} />
          <circle cx="84" cy="52" r="2" fill={INK} stroke="none" />
          <ellipse cx="110" cy="64" rx="10" ry="6" fill={SUN} />
          <polygon points="100,64 92,58 92,70" fill={SUN} />
          <circle cx="116" cy="40" r="3" fill="#fff" />
          <circle cx="122" cy="32" r="2.5" fill="#fff" />
        </>
      );
    case "boxes":
      return (
        <>
          <rect x="20" y="18" width="140" height="68" rx="8" fill="#fff3c4" />
          <rect x="30" y="34" width="56" height="44" rx="6" fill={SKY} />
          <rect x="94" y="34" width="56" height="44" rx="6" fill={SKY} />
          <rect x="36" y="48" width="20" height="22" rx="3" fill={CORAL} />
          <rect x="60" y="48" width="20" height="22" rx="3" fill={CORAL} />
          <rect x="100" y="48" width="20" height="22" rx="3" fill={CORAL} />
          <rect x="124" y="48" width="20" height="22" rx="3" fill={CORAL} />
        </>
      );
    case "clock":
      return (
        <>
          <circle cx="90" cy="52" r="32" fill="#fff" />
          <line x1="90" y1="52" x2="90" y2="30" strokeWidth="4" />
          <line x1="90" y1="52" x2="108" y2="52" strokeWidth="4" />
          <circle cx="90" cy="52" r="4" fill={CORAL} />
          <circle cx="34" cy="36" r="12" fill={SUN} />
          <path d="M148 26a12 12 0 1 0 10 18 9 9 0 1 1-10-18z" fill="#19345f" />
          <text x="34" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} stroke="none">AM</text>
          <text x="148" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} stroke="none">PM</text>
        </>
      );
    case "plane":
      return (
        <>
          <line x1="90" y1="14" x2="90" y2="86" stroke={CORAL} strokeWidth="4" strokeDasharray="6 5" />
          <text x="48" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} stroke="none">TH</text>
          <text x="132" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} stroke="none">LA</text>
          <path d="M46 58l44-8 44 8-44 6z" fill={SKY} />
          <polygon points="84,52 90,34 96,52" fill={TEAL} />
          <circle cx="62" cy="74" r="6" fill={MINT} />
          <circle cx="118" cy="74" r="6" fill={MINT} />
        </>
      );
    default:
      return <text x="90" y="62" textAnchor="middle" fontSize="38" fontWeight="700" fill={TEAL} stroke="none">?</text>;
  }
}

export default function HintArt({ name, label }) {
  return (
    <div className="hint-box">
      <span className="hint-tag">{label}</span>
      <svg className="hint-svg" viewBox="0 0 180 100" aria-hidden="true">
        <g stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <Art name={name} />
        </g>
      </svg>
    </div>
  );
}
