import { motion } from "motion/react";

// หัวการ์ตูนที่มองทะลุเห็นข้างใน  mode: idle | scan | nut | happy
export default function Head({ mode }) {
  const happy = mode === "happy";
  return (
    <motion.svg
      className="head"
      viewBox="0 0 200 200"
      aria-hidden="true"
      animate={mode === "scan" ? { rotate: [-2, 2, -2] } : { y: [0, -6, 0] }}
      transition={{ duration: mode === "scan" ? 0.35 : 2.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <clipPath id="skull"><path d="M46 88a54 50 0 0 1 108 0z" /></clipPath>
      </defs>
      <g stroke="#1c2456" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="27" cy="112" r="14" fill="#ffb98f" />
        <circle cx="173" cy="112" r="14" fill="#ffb98f" />
        <path d="M30 96a70 74 0 0 1 140 0v28c0 40-32 62-70 62s-70-22-70-62z" fill="#ffd0ad" />
        <path d="M46 88a54 50 0 0 1 108 0z" fill="#19345f" />

        {happy ? (
          <g stroke="none" clipPath="url(#skull)">
            <path d="M58 88c-8-18 4-30 16-29 4-14 24-15 27-4 6-10 24-8 26 5 14 0 22 14 15 28z" fill="#ff8fa3" />
            <path d="M74 72c6-6 12 2 7 8M101 58v28M120 70c-7-4-11 4-5 10" fill="none" stroke="#d9536b" strokeWidth="4" strokeLinecap="round" />
          </g>
        ) : mode === "nut" ? (
          <motion.g
            strokeWidth="3"
            animate={{ x: [-34, 34, -34], rotate: [-160, 160, -160] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M88 78c-7-1-10-12 0-14 6-1 7 3 12 3s6-4 12-3c10 2 7 13 0 14-6 1-7-3-12-3s-6 4-12 3z" fill="#e0a458" />
          </motion.g>
        ) : (
          <text x="100" y="80" textAnchor="middle" fontSize="38" fontWeight="700" fill="#7de3dc" stroke="none">?</text>
        )}

        {mode === "scan" && (
          <g clipPath="url(#skull)">
            <motion.path
              d="M46 0v100" stroke="#7de3dc" strokeWidth="9"
              animate={{ x: [0, 108, 0] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        )}

        {happy ? (
          <path d="M62 118q9-11 18 0M120 118q9-11 18 0" fill="none" />
        ) : (
          <g fill="#1c2456" stroke="none"><circle cx="72" cy="116" r="6" /><circle cx="128" cy="116" r="6" /></g>
        )}
        {happy ? (
          <path d="M74 140h52c-2 30-50 30-52 0z" fill="#ff6b7a" />
        ) : mode === "nut" ? (
          <path d="M80 154q10-12 20 0t20 0" fill="none" />
        ) : (
          <path d="M84 150h32" fill="none" />
        )}
      </g>
    </motion.svg>
  );
}
