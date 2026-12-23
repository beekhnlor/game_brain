import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { config } from "../config.js";
import { playDodge } from "../sound.js";

const DANGER = 110; // เมาส์เข้าใกล้ขอบปุ่มกี่ px ถึงจะเริ่มหนี
const MARGIN = 16; // ระยะห่างจากขอบจอ

// ระยะจากเมาส์ถึงขอบสี่เหลี่ยม
const distance = (p, r) =>
  Math.hypot(
    Math.max(r.left - p.x, 0, p.x - (r.left + r.width)),
    Math.max(r.top - p.y, 0, p.y - (r.top + r.height))
  );

const overlaps = (a, b, gap) =>
  a.left < b.right + gap &&
  a.left + a.width > b.left - gap &&
  a.top < b.bottom + gap &&
  a.top + a.height > b.top - gap;

export default function RunawayQuestion({ title, note, yes, no, teases: teasesProp, onYes }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dodges, setDodges] = useState(0);
  const slot = useRef(null); // ตำแหน่งเดิมของปุ่ม "ไม่"
  const yesBtn = useRef(null);
  const heading = useRef(null);
  const offsetRef = useRef(offset);
  const lastDodge = useRef(0);

  const runAway = useCallback((pointer) => {
    const home = slot.current.getBoundingClientRect();
    const yesRect = yesBtn.current.getBoundingClientRect();
    const textRect = heading.current.getBoundingClientRect();
    const { width, height } = home;
    const maxX = document.documentElement.clientWidth - width - MARGIN;
    const maxY = window.innerHeight - height - MARGIN;

    // สุ่มหลายจุด แล้วใช้จุดแรกที่ไกลเมาส์พอและไม่ทับปุ่ม "ใช่" หรือคำถาม
    let best = null;
    for (let i = 0; i < 40; i++) {
      const spot = {
        left: MARGIN + Math.random() * (maxX - MARGIN),
        top: MARGIN + Math.random() * (maxY - MARGIN),
        width,
        height,
      };
      if (overlaps(spot, yesRect, 24) || overlaps(spot, textRect, 8)) continue;
      const d = distance(pointer, spot);
      if (!best || d > best.d) best = { ...spot, d };
      if (d > DANGER * 1.8) break;
    }
    if (!best) return;

    offsetRef.current = { x: best.left - home.left, y: best.top - home.top };
    setOffset(offsetRef.current);
    setDodges((n) => n + 1);
    lastDodge.current = Date.now();
    playDodge();
  }, []);

  // คอมพิวเตอร์: หนีตั้งแต่เมาส์เข้าใกล้ ยังไม่ทันแตะปุ่ม
  useEffect(() => {
    const onMove = (e) => {
      if (e.pointerType === "touch" || Date.now() - lastDodge.current < 120) return;
      const home = slot.current.getBoundingClientRect();
      const now = {
        left: home.left + offsetRef.current.x,
        top: home.top + offsetRef.current.y,
        width: home.width,
        height: home.height,
      };
      const p = { x: e.clientX, y: e.clientY };
      if (distance(p, now) < DANGER && !yesBtn.current.contains(e.target)) runAway(p);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [runAway]);

  // มือถือ: หนีทันทีที่นิ้วแตะ
  const block = (e) => {
    e.preventDefault();
    runAway({ x: e.clientX, y: e.clientY });
  };

  const teases = teasesProp || config.noTeases;
  const label = dodges === 0 ? no : teases[(dodges - 1) % teases.length];

  return (
    <section className="card">
      <div ref={heading}>
        <h1>{title}</h1>
        <p className="note">{note}</p>
      </div>
      <div className="choices">
        <motion.button
          ref={yesBtn}
          className="btn btn-yes"
          onClick={onYes}
          animate={{ scale: 1 + Math.min(dodges, 6) * 0.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          {yes}
        </motion.button>

        <span ref={slot} className="no-slot">
          <motion.button
            className="btn btn-no"
            tabIndex={-1}
            onPointerDown={block}
            onClick={(e) => e.preventDefault()}
            animate={{ x: offset.x, y: offset.y, rotate: dodges % 2 ? 6 : dodges ? -6 : 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
          >
            {label}
          </motion.button>
        </span>
      </div>
    </section>
  );
}
