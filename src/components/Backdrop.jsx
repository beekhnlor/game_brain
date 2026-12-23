import { motion } from "motion/react";

// ฉากหลังการ์ตูนมีชีวิตพร้อมตัวละครแอนิเมชันรอบจอ (ปรับสีอัตโนมัติตามธีม sun / dark / pastel)
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      {/* แสงฟุ้งละมุน + รัศมีหมุนอ่อนๆ */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="sunburst" />

      {/* ก้อนเมฆลอยช้าๆ ด้านบน */}
      <svg className="cloud cloud-1" viewBox="0 0 180 80">
        <path
          d="M36 66h108c16 0 26-10 26-22 0-11-9-20-21-21-4-12-16-20-30-20-12 0-23 7-28 17-4-2-9-3-14-3-14 0-25 10-27 23-9 2-16 9-16 18 0 10 8 18 22 18z"
          fill="currentColor"
        />
      </svg>
      <svg className="cloud cloud-2" viewBox="0 0 160 72">
        <path
          d="M30 60h100c14 0 22-9 22-19 0-10-8-18-19-19-4-11-15-18-27-18-11 0-21 6-26 15-3-1-8-2-12-2-12 0-22 9-24 20-8 2-14 8-14 16 0 9 7 15 20 15z"
          fill="currentColor"
        />
      </svg>

      {/* ดวงจันทร์/ดาววิ้ง สำหรับโหมดกลางคืน & ประดับทั่วไป */}
      <div className="twinkle tw-1" />
      <div className="twinkle tw-2" />
      <div className="twinkle tw-3" />
      <div className="twinkle tw-4" />
      <div className="twinkle tw-5" />

      {/* === ตัวละครที่ 1 (ซ้ายบน): หุ่นยนต์เจ็ตแพ็กบินวนเบาๆ === */}
      <motion.svg
        className="mascot mascot-tl"
        viewBox="0 0 160 170"
        animate={{ y: [0, -14, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <g stroke="#1c2456" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          {/* เปลวไฟเจ็ตแพ็ก */}
          <motion.path
            d="M42 118q-10 20 0 34 10-14 0-34z"
            fill="#ff9f43"
            animate={{ scaleY: [0.85, 1.25, 0.85] }}
            transition={{ duration: 0.45, repeat: Infinity }}
            style={{ transformOrigin: "42px 118px" }}
          />
          <motion.path
            d="M118 118q-10 20 0 34 10-14 0-34z"
            fill="#ffcf33"
            animate={{ scaleY: [1.2, 0.8, 1.2] }}
            transition={{ duration: 0.42, repeat: Infinity }}
            style={{ transformOrigin: "118px 118px" }}
          />
          {/* ปีกเจ็ตเล็ก */}
          <rect x="28" y="84" width="22" height="36" rx="8" fill="#ff6b7a" />
          <rect x="110" y="84" width="22" height="36" rx="8" fill="#ff6b7a" />
          {/* เสาอากาศ */}
          <line x1="80" y1="22" x2="80" y2="38" />
          <motion.circle
            cx="80" cy="18" r="7" fill="#7de3dc"
            animate={{ scale: [1, 1.28, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            style={{ transformOrigin: "80px 18px" }}
          />
          {/* หัวหุ่นยนต์ */}
          <rect x="40" y="38" width="80" height="62" rx="22" fill="#bce8f7" />
          <rect x="52" y="52" width="56" height="28" rx="12" fill="#19345f" />
          <motion.g
            animate={{ scaleY: [1, 1, 0.12, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
            style={{ transformOrigin: "80px 66px" }}
          >
            <circle cx="68" cy="66" r="5" fill="#7de3dc" stroke="none" />
            <circle cx="92" cy="66" r="5" fill="#7de3dc" stroke="none" />
          </motion.g>
          <path d="M68 88q12 6 24 0" fill="none" strokeWidth="3.5" />
          {/* ลำตัว */}
          <rect x="54" y="100" width="52" height="32" rx="14" fill="#fff" />
          <circle cx="80" cy="116" r="6" fill="#ffcf33" />
          {/* แขนโบก */}
          <motion.path
            d="M48 106q-16-8-22-24"
            fill="none"
            strokeWidth="6"
            animate={{ rotate: [-12, 18, -12] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "48px 106px" }}
          />
        </g>
      </motion.svg>

      {/* === ตัวละครที่ 2 (ขวาบน): มนุษย์ต่างดาวในจานบิน UFO === */}
      <motion.svg
        className="mascot mascot-tr"
        viewBox="0 0 180 165"
        animate={{ y: [0, -10, 0], x: [0, 6, 0], rotate: [2, -2, 2] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <defs>
          <linearGradient id="ufoBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7de3dc" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7de3dc" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* ลำแสงดูด */}
        <motion.polygon
          points="68,94 112,94 140,160 40,160"
          fill="url(#ufoBeam)"
          animate={{ opacity: [0.35, 0.85, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <g stroke="#1c2456" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          {/* ตัวเอเลี่ยนข้างในโดม */}
          <path d="M58 68a32 34 0 0 1 64 0z" fill="#e0f7fa" opacity="0.88" />
          <ellipse cx="90" cy="56" rx="17" ry="15" fill="#c084fc" />
          <circle cx="83" cy="54" r="3.4" fill="#1c2456" stroke="none" />
          <circle cx="97" cy="54" r="3.4" fill="#1c2456" stroke="none" />
          <path d="M84 63q6 4 12 0" fill="none" strokeWidth="3" />
          {/* หนวดกระดิก */}
          <line x1="78" y1="43" x2="72" y2="30" strokeWidth="3.5" />
          <line x1="102" y1="43" x2="108" y2="30" strokeWidth="3.5" />
          <circle cx="71" cy="28" r="4" fill="#ffcf33" />
          <circle cx="109" cy="28" r="4" fill="#ffcf33" />
          {/* โดมแก้วใสทับหน้า */}
          <path d="M56 70a34 36 0 0 1 68 0" fill="none" />
          {/* ตัวยาน UFO */}
          <ellipse cx="90" cy="78" rx="64" ry="20" fill="#19a7a0" />
          <ellipse cx="90" cy="88" rx="34" ry="10" fill="#19345f" />
          <motion.circle cx="52" cy="79" r="5" fill="#ffcf33" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 0.9, repeat: Infinity }} />
          <motion.circle cx="90" cy="83" r="5" fill="#ff6b7a" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 0.9, repeat: Infinity }} />
          <motion.circle cx="128" cy="79" r="5" fill="#ffcf33" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 0.9, repeat: Infinity, delay: 0.3 }} />
        </g>
      </motion.svg>

      {/* === ตัวละครที่ 3 (ซ้ายล่าง): น้องสมองอัจฉริยะชูหลอดไฟไอเดีย === */}
      <motion.svg
        className="mascot mascot-bl"
        viewBox="0 0 180 180"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      >
        <g stroke="#1c2456" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          {/* หลอดไฟไอเดียส่องแสง */}
          <motion.g
            animate={{ scale: [0.95, 1.12, 0.95], rotate: [-4, 4, -4] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "136px 46px" }}
          >
            <line x1="136" y1="12" x2="136" y2="20" stroke="#ffcf33" strokeWidth="4" />
            <line x1="112" y1="22" x2="118" y2="28" stroke="#ffcf33" strokeWidth="4" />
            <line x1="160" y1="22" x2="154" y2="28" stroke="#ffcf33" strokeWidth="4" />
            <circle cx="136" cy="44" r="18" fill="#ffcf33" />
            <rect x="128" y="60" width="16" height="10" rx="4" fill="#cbd5e1" />
          </motion.g>
          {/* ร่างกายน้องสมอง */}
          <path
            d="M42 128c-16-8-22-34-4-48-2-22 22-36 42-26 18-16 50-6 52 18 22 6 24 38 4 50 0 22-24 34-46 28-24 6-46-4-48-22z"
            fill="#ff8fa3"
          />
          {/* รอยหยักสมองน่ารัก */}
          <path d="M58 84q12 10 22-2M98 74q12 12 22 2M88 60v16" fill="none" stroke="#d9536b" strokeWidth="4" />
          {/* ตากะพริบ & แก้มแดง */}
          <circle cx="64" cy="118" r="7" fill="#ff6b7a" stroke="none" opacity="0.55" />
          <circle cx="116" cy="118" r="7" fill="#ff6b7a" stroke="none" opacity="0.55" />
          <motion.g
            animate={{ scaleY: [1, 1, 0.1, 1] }}
            transition={{ duration: 4.1, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
            style={{ transformOrigin: "90px 108px" }}
          >
            <circle cx="76" cy="108" r="5.5" fill="#1c2456" stroke="none" />
            <circle cx="104" cy="108" r="5.5" fill="#1c2456" stroke="none" />
          </motion.g>
          <path d="M80 124q10 9 20 0" fill="none" strokeWidth="4" />
          {/* แขนชู */}
          <path d="M132 104q12-16 6-30" fill="none" strokeWidth="6" />
          {/* ขาสั้นแกว่ง */}
          <motion.path d="M74 150v20" fill="none" strokeWidth="6" animate={{ rotate: [-8, 8, -8] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ transformOrigin: "74px 150px" }} />
          <motion.path d="M106 150v20" fill="none" strokeWidth="6" animate={{ rotate: [8, -8, 8] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ transformOrigin: "106px 150px" }} />
        </g>
      </motion.svg>

      {/* === ตัวละครที่ 4 (ขวาล่าง): น้องชานมไข่มุกกระโดดดึ๋งๆ (เข้าธีมค่าซ่อม!) === */}
      <motion.svg
        className="mascot mascot-br"
        viewBox="0 0 160 185"
        animate={{ y: [0, -14, 0], rotate: [2, -3, 2] }}
        transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut" }}
      >
        <g stroke="#1c2456" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          {/* หลอดดูด */}
          <rect x="74" y="12" width="14" height="46" rx="5" fill="#ff6b7a" transform="rotate(10 81 35)" />
          {/* ฝาโดม */}
          <path d="M40 62a40 28 0 0 1 80 0z" fill="#fff" />
          {/* แก้วชานม */}
          <polygon points="38,62 122,62 110,156 50,156" fill="#ffd9a0" />
          <rect x="34" y="56" width="92" height="12" rx="6" fill="#8fe3c0" />
          {/* เม็ดไข่มุกดึ๋งๆ */}
          <circle cx="64" cy="140" r="8" fill="#4a312c" />
          <circle cx="81" cy="144" r="8" fill="#4a312c" />
          <circle cx="98" cy="139" r="8" fill="#4a312c" />
          <circle cx="72" cy="128" r="6.5" fill="#4a312c" />
          <circle cx="91" cy="129" r="6.5" fill="#4a312c" />
          {/* หน้าวิ้งกี้ */}
          <circle cx="62" cy="103" r="6.5" fill="#ff8fa3" stroke="none" opacity="0.7" />
          <circle cx="98" cy="103" r="6.5" fill="#ff8fa3" stroke="none" opacity="0.7" />
          <circle cx="68" cy="95" r="5" fill="#1c2456" stroke="none" />
          <path d="M87 95q5-7 10 0" fill="none" strokeWidth="4" />
          <path d="M72 106q8 9 16 0" fill="none" strokeWidth="4" />
          {/* ขา */}
          <line x1="66" y1="156" x2="62" y2="174" strokeWidth="6" />
          <line x1="94" y1="156" x2="98" y2="174" strokeWidth="6" />
        </g>
      </motion.svg>

      {/* ของประดับเล็กๆ ลอยรอบจอ */}
      <svg className="deco deco-1" viewBox="0 0 64 64">
        <path d="M32 4l7.5 18.5L58 30l-18.5 7.5L32 56l-7.5-18.5L6 30l18.5-7.5z" fill="#fff" stroke="#1c2456" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <svg className="deco deco-2" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="18" fill="#ff6b7a" stroke="#1c2456" strokeWidth="4.5" />
        <circle cx="26" cy="26" r="4.5" fill="#fff" opacity="0.7" />
      </svg>
      <svg className="deco deco-3" viewBox="0 0 64 64">
        <rect x="14" y="14" width="36" height="36" rx="10" fill="#19a7a0" stroke="#1c2456" strokeWidth="4.5" transform="rotate(14 32 32)" />
      </svg>
      <svg className="deco deco-4" viewBox="0 0 64 64">
        <path d="M16 32h32M32 16v32" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      </svg>
      <svg className="deco deco-5" viewBox="0 0 64 64">
        <path d="M32 8l24 44H8z" fill="#8fe3c0" stroke="#1c2456" strokeWidth="4.5" strokeLinejoin="round" />
      </svg>
      <svg className="deco deco-6" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="16" fill="#fff" stroke="#1c2456" strokeWidth="4.5" />
        <text x="32" y="40" textAnchor="middle" fontSize="24" fontWeight="700" fill="#1c2456">?</text>
      </svg>
      <svg className="deco deco-7" viewBox="0 0 64 64">
        <path d="M32 6l7 16 17 2-13 11 4 17-15-9-15 9 4-17-13-11 17-2z" fill="#ffcf33" stroke="#1c2456" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <svg className="deco deco-8" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="18" fill="#c084fc" stroke="#1c2456" strokeWidth="4.5" />
        <path d="M24 32h16M32 24v16" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </svg>

      {/* เนินเขาการ์ตูนซ้อนกันด้านล่าง ให้เหมือนโลกเกมมือถือ */}
      <svg className="hills" viewBox="0 0 1440 220" preserveAspectRatio="none">
        <path
          className="hill-back"
          d="M0,120 C240,40 420,170 720,105 C1020,40 1200,150 1440,85 L1440,220 L0,220 Z"
        />
        <path
          className="hill-front"
          d="M0,155 C260,115 520,205 840,148 C1120,98 1290,175 1440,135 L1440,220 L0,220 Z"
        />
      </svg>
    </div>
  );
}
