import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { config } from "../config.js";
import { playDodge } from "../sound.js";
import { DizzyFaceIcon } from "./Icons.jsx";

const DANGER = 105;
const MARGIN = 16;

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

export default function GiveUpModal({ onContinue, t }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dodges, setDodges] = useState(0);
  const slot = useRef(null);
  const continueBtn = useRef(null);
  const heading = useRef(null);
  const offsetRef = useRef(offset);
  const lastDodge = useRef(0);

  const runAway = useCallback((pointer) => {
    if (!slot.current || !continueBtn.current || !heading.current) return;
    const home = slot.current.getBoundingClientRect();
    const yesRect = continueBtn.current.getBoundingClientRect();
    const textRect = heading.current.getBoundingClientRect();
    const { width, height } = home;
    const maxX = Math.max(MARGIN, document.documentElement.clientWidth - width - MARGIN);
    const maxY = Math.max(MARGIN, window.innerHeight - height - MARGIN);

    let best = null;
    for (let i = 0; i < 40; i++) {
      const spot = {
        left: MARGIN + Math.random() * (maxX - MARGIN),
        top: MARGIN + Math.random() * (maxY - MARGIN),
        width,
        height,
      };
      if (overlaps(spot, yesRect, 20) || overlaps(spot, textRect, 10)) continue;
      const d = pointer ? distance(pointer, spot) : 999;
      if (!best || d > best.d) best = { ...spot, d };
      if (pointer && d > DANGER * 1.8) break;
    }
    if (!best) return;

    offsetRef.current = { x: best.left - home.left, y: best.top - home.top };
    setOffset(offsetRef.current);
    setDodges((n) => n + 1);
    lastDodge.current = Date.now();
    if (pointer) playDodge();
  }, []);

  // Desktop: หนีทันทีที่เมาส์เข้าใกล้
  useEffect(() => {
    const onMove = (e) => {
      if (e.pointerType === "touch" || Date.now() - lastDodge.current < 120) return;
      if (!slot.current || !continueBtn.current) return;
      const home = slot.current.getBoundingClientRect();
      const now = {
        left: home.left + offsetRef.current.x,
        top: home.top + offsetRef.current.y,
        width: home.width,
        height: home.height,
      };
      const p = { x: e.clientX, y: e.clientY };
      if (distance(p, now) < DANGER && !continueBtn.current.contains(e.target)) runAway(p);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [runAway]);

  // ขยับหลบไปมาเองแบบกวนๆ เป็นระยะ
  useEffect(() => {
    const t = setInterval(() => {
      if (Date.now() - lastDodge.current < 1500) return;
      runAway(null);
    }, 2200);
    return () => clearInterval(t);
  }, [runAway]);

  const block = (e) => {
    e.preventDefault();
    runAway({ x: e.clientX, y: e.clientY });
  };

  const giveUp = t?.giveUp || config.giveUp;
  const giveUpTeases = t?.giveUpTeases || config.giveUpTeases;
  const label = dodges === 0 ? giveUp.giveUpBtn : giveUpTeases[(dodges - 1) % giveUpTeases.length];

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="modal-card"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="giveup-title"
        initial={{ scale: 0.7, rotate: -4, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 20 }}
      >
        <div ref={heading}>
          <DizzyFaceIcon />
          <h2 id="giveup-title">{giveUp.title}</h2>
          <p className="note">{giveUp.note}</p>
        </div>

        <div className="choices modal-actions">
          <motion.button
            ref={continueBtn}
            className="btn btn-yes"
            onClick={onContinue}
            animate={{ scale: 1 + Math.min(dodges, 6) * 0.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            {giveUp.continueBtn}
          </motion.button>

          <span ref={slot} className="no-slot giveup-slot">
            <motion.button
              className="btn btn-no"
              tabIndex={-1}
              onPointerDown={block}
              onClick={(e) => e.preventDefault()}
              animate={{
                x: offset.x,
                y: offset.y,
                rotate: dodges % 2 ? 7 : dodges ? -7 : 0,
              }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
            >
              <motion.span
                className="wiggle-label"
                animate={{ x: [-4, 4, -4] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
              >
                {label}
              </motion.span>
            </motion.button>
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
