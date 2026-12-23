import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { fetchGlobalLeaderboard } from "../utils/roomSync.js";
import { playClick } from "../sound.js";
import { TrophyIcon } from "./Icons.jsx";

const MEDALS = ["🥇", "🥈", "🥉"];

export default function GlobalBoardModal({ t, localBest, onClose }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const load = async () => {
    setLoading(true);
    setErr("");
    try {
      const data = await fetchGlobalLeaderboard(10);
      setRows(data);
    } catch {
      setErr(t.networkRetryMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-card global-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="global-title"
        initial={{ scale: 0.85, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="settings-head">
          <h2 id="global-title" className="title-with-icon">
            <TrophyIcon />
            {t.globalBoardTitle}
          </h2>
          <button type="button" className="close-x" onClick={() => { playClick(); onClose(); }} aria-label={t.close}>
            ×
          </button>
        </div>

        <p className="note small-note">{t.globalBoardSub}</p>

        {loading ? (
          <div className="global-loading">{t.connecting}</div>
        ) : err ? (
          <div className="global-empty">
            <p>{err}</p>
            <button type="button" className="mini-btn alt" onClick={() => { playClick(); load(); }}>
              {t.retryBtn}
            </button>
          </div>
        ) : rows.length === 0 ? (
          <div className="global-empty">
            <p>{t.globalEmpty}</p>
            {localBest > 0 && <small>{t.bestLabel}: {localBest}</small>}
          </div>
        ) : (
          <ol className="lb-list global-list">
            {rows.map((p, i) => (
              <motion.li
                key={p.id}
                className={`lb-row ${i === 0 ? "top" : ""}`}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <span className="lb-rank">{MEDALS[i] ?? i + 1}</span>
                <div className="lb-info">
                  <b>{p.name}</b>
                  <span className="lb-sub">
                    {t.roomPrefix} {p.roomCode} • {Math.round(p.totalTime || 0)} {t.quiz.timeUnit}
                  </span>
                </div>
                <span className="lb-score">
                  {p.score}
                  <small>/{p.total}</small>
                </span>
              </motion.li>
            ))}
          </ol>
        )}

        <button type="button" className="btn btn-yes solo full-btn" onClick={() => { playClick(); onClose(); }}>
          {t.close}
        </button>
      </motion.div>
    </motion.div>
  );
}
