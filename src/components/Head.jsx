import { motion } from "motion/react";

// หัวการ์ตูนมองทะลุสมอง รองรับอารมณ์หลากหลาย: idle | scan | nut | happy | shock | sweat | think
export default function Head({ mode = "idle", size }) {
  const happy = mode === "happy";
  const shock = mode === "shock";
  const sweat = mode === "sweat";
  const think = mode === "think";

  const anim =
    mode === "scan"
      ? { rotate: [-2, 2, -2] }
      : shock
        ? { x: [-4, 4, -3, 3, 0], rotate: [-3, 3, 0] }
        : happy
          ? { y: [0, -8, 0], scale: [1, 1.04, 1] }
          : { y: [0, -5, 0] };

  const trans =
    mode === "scan"
      ? { duration: 0.35, repeat: Infinity, ease: "easeInOut" }
      : shock
        ? { duration: 0.4 }
        : happy
          ? { duration: 0.9, repeat: Infinity, ease: "easeInOut" }
          : { duration: 2.6, repeat: Infinity, ease: "easeInOut" };

  return (
    <motion.svg
      className="head"
      style={size ? { width: size, marginBottom: 0 } : undefined}
      viewBox="0 0 200 200"
      aria-hidden="true"
      animate={anim}
      transition={trans}
    >
      <defs>
        <clipPath id="skull"><path d="M46 88a54 50 0 0 1 108 0z" /></clipPath>
      </defs>
      <g stroke="#1c2456" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {/* หู */}
        <circle cx="27" cy="112" r="14" fill="#ffb98f" />
        <circle cx="173" cy="112" r="14" fill="#ffb98f" />
        {/* หน้า */}
        <path d="M30 96a70 74 0 0 1 140 0v28c0 40-32 62-70 62s-70-22-70-62z" fill="#ffd0ad" />
        {/* แก้มชมพูตอนดีใจ */}
        {happy && (
          <g fill="#ff8fa3" stroke="none" opacity="0.65">
            <circle cx="58" cy="134" r="10" />
            <circle cx="142" cy="134" r="10" />
          </g>
        )}
        {/* กระจกกะโหลก */}
        <path d="M46 88a54 50 0 0 1 108 0z" fill="#19345f" />

        {happy ? (
          <g stroke="none" clipPath="url(#skull)">
            <motion.g
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "100px 75px" }}
            >
              <path d="M58 88c-8-18 4-30 16-29 4-14 24-15 27-4 6-10 24-8 26 5 14 0 22 14 15 28z" fill="#ff8fa3" />
              <path d="M74 72c6-6 12 2 7 8M101 58v28M120 70c-7-4-11 4-5 10" fill="none" stroke="#d9536b" strokeWidth="4" strokeLinecap="round" />
            </motion.g>
          </g>
        ) : mode === "nut" ? (
          <motion.g
            strokeWidth="3"
            animate={{ x: [-34, 34, -34], rotate: [-160, 160, -160] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M88 78c-7-1-10-12 0-14 6-1 7 3 12 3s6-4 12-3c10 2 7 13 0 14-6 1-7-3-12-3s-6 4-12 3z" fill="#e0a458" />
          </motion.g>
        ) : shock ? (
          <g stroke="none">
            <text x="100" y="79" textAnchor="middle" fontSize="38" fontWeight="700" fill="#ff6b7a">!</text>
          </g>
        ) : sweat ? (
          <g stroke="none">
            <text x="100" y="79" textAnchor="middle" fontSize="32" fontWeight="700" fill="#ffcf33">!?! </text>
          </g>
        ) : think ? (
          <motion.text
            x="100" y="79" textAnchor="middle" fontSize="34" fontWeight="700" fill="#7de3dc" stroke="none"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          >
            ?
          </motion.text>
        ) : (
          <text x="100" y="80" textAnchor="middle" fontSize="38" fontWeight="700" fill="#7de3dc" stroke="none">?</text>
        )}

        {/* แสงสแกน */}
        {mode === "scan" && (
          <g clipPath="url(#skull)">
            <motion.path
              d="M46 0v100" stroke="#7de3dc" strokeWidth="9"
              animate={{ x: [0, 108, 0] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        )}

        {/* หยดเหงื่อตอนใกล้หมดเวลา */}
        {sweat && (
          <motion.path
            d="M158 76q11 14 11 22a11 11 0 0 1-22 0c0-8 11-22 11-22z"
            fill="#7de3dc"
            strokeWidth="3.5"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        {/* ตา */}
        {happy ? (
          <path d="M62 118q9-11 18 0M120 118q9-11 18 0" fill="none" />
        ) : shock ? (
          <g strokeWidth="4">
            <circle cx="72" cy="116" r="10" fill="#fff" />
            <circle cx="128" cy="116" r="10" fill="#fff" />
            <circle cx="72" cy="116" r="3.5" fill="#1c2456" stroke="none" />
            <circle cx="128" cy="116" r="3.5" fill="#1c2456" stroke="none" />
          </g>
        ) : sweat ? (
          <g fill="#1c2456" stroke="none">
            <circle cx="72" cy="118" r="6" />
            <circle cx="128" cy="118" r="6" />
            <path d="M60 103l20 6M140 103l-20 6" fill="none" stroke="#1c2456" strokeWidth="4" />
          </g>
        ) : think ? (
          <g fill="#1c2456" stroke="none">
            <circle cx="75" cy="114" r="6" />
            <circle cx="131" cy="114" r="6" />
            <path d="M62 104h18M118 101q10-6 20 0" fill="none" stroke="#1c2456" strokeWidth="4" />
          </g>
        ) : (
          <motion.g
            fill="#1c2456"
            stroke="none"
            animate={{ scaleY: [1, 1, 0.12, 1] }}
            transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.92, 0.96, 1] }}
            style={{ transformOrigin: "100px 116px" }}
          >
            <circle cx="72" cy="116" r="6" />
            <circle cx="128" cy="116" r="6" />
          </motion.g>
        )}

        {/* ปาก */}
        {happy ? (
          <path d="M74 140h52c-2 30-50 30-52 0z" fill="#ff6b7a" />
        ) : shock ? (
          <ellipse cx="100" cy="152" rx="12" ry="14" fill="#c81e3a" />
        ) : sweat ? (
          <path d="M82 152q9-7 18 0t18 0" fill="none" />
        ) : mode === "nut" ? (
          <path d="M80 154q10-12 20 0t20 0" fill="none" />
        ) : think ? (
          <path d="M86 150q14 5 28-4" fill="none" />
        ) : (
          <path d="M84 150h32" fill="none" />
        )}

        {/* ดาววิ้งรอบหัวตอนดีใจหรือหน้าแรก */}
        {(happy || mode === "idle") && (
          <g fill={happy ? "#ffcf33" : "#7de3dc"} stroke="#1c2456" strokeWidth="2.5">
            <motion.path
              d="M28 54l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"
              animate={{ scale: [0.75, 1.22, 0.75], rotate: [0, 22, 0] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              style={{ transformOrigin: "28px 68px" }}
            />
            <motion.path
              d="M172 44l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"
              animate={{ scale: [1.1, 0.7, 1.1], rotate: [0, -18, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{ transformOrigin: "172px 55px" }}
            />
          </g>
        )}
      </g>
    </motion.svg>
  );
}
