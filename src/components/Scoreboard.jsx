import { useState } from "react";
import { motion } from "motion/react";
import { playClick } from "../sound.js";
import { buildScoreShareUrl, rankPlayers } from "../utils/roomSync.js";
import { CopyIcon, TrophyIcon } from "./Icons.jsx";

const MEDALS = ["🥇", "🥈", "🥉"];

// ตารางคะแนนแบบนำกลับมาใช้ได้ทั้งตอนเล่นสดและหน้าสรุปผล
export function ScoreboardTable({ players = [], highlightId }) {
  const ranked = rankPlayers(players);
  if (!ranked.length) return null;

  return (
    <ol className="lb-list">
      {ranked.map((p, i) => {
        const isTop = i === 0 && (p.score > 0 || p.finished);
        return (
          <motion.li
            key={p.id}
            layout
            className={`lb-row ${isTop ? "top" : ""} ${p.id === highlightId ? "me" : ""}`}
          >
            <span className="lb-rank">{MEDALS[i] ?? i + 1}</span>
            <div className="lb-info">
              <b>{p.name}</b>
              <span className="lb-sub">
                {p.finished ? `จบแล้ว • ${Math.round(p.totalTime || 0)} วิ` : `ตอบไปแล้ว ${p.answered}/${p.total}`}
              </span>
            </div>
            <span className="lb-score">
              {p.score}
              <small>/{p.total}</small>
            </span>
          </motion.li>
        );
      })}
    </ol>
  );
}

export default function Scoreboard({ room, lastPlayer, onRematch, onHome }) {
  const [copied, setCopied] = useState(false);
  const ranked = rankPlayers(room?.players || []);
  const winner = ranked[0];
  const loser = ranked.length > 1 ? ranked[ranked.length - 1] : null;
  const isTie = ranked.length > 1 && ranked[0].score === ranked[1].score;
  const sharePlayer = lastPlayer || winner;
  const shareUrl = room?.code && sharePlayer ? buildScoreShareUrl(room.code, sharePlayer) : "";

  const waText = sharePlayer
    ? `แข่งเครื่องสแกนความฉลาด ห้อง ${room.code}\n${sharePlayer.name} ตอบถูก ${sharePlayer.score}/${sharePlayer.total} ข้อ!\nกดลิงก์นี้เพื่อเพิ่มคะแนนเข้าสกอร์บอร์ด:\n${shareUrl}`
    : "";
  const waLink = `https://wa.me/?text=${encodeURIComponent(waText)}`;

  const copyShare = async () => {
    playClick();
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const el = document.createElement("textarea");
      el.value = shareUrl;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="card lb-card">
      <div className="lb-hero">
        <div className="trophy-circle">
          <TrophyIcon />
        </div>
        <span className="step-pill">สกอร์บอร์ด • ห้อง {room?.code}</span>
        <h1>
          {winner
            ? isTie
              ? "คะแนนสูสีเสมอกัน!"
              : `แชมป์: ${winner.name}!`
            : "สรุปผลคะแนน"}
        </h1>
        {loser && loser.score < winner.score && (
          <p className="note">
            คนบ๊วย <b>{loser.name}</b> เลี้ยงชานม 1 แก้วนะ 🧋
          </p>
        )}
      </div>

      <ScoreboardTable players={ranked} highlightId={lastPlayer?.id} />

      <div className="lb-actions">
        {shareUrl && (
          <div className="share-row">
            <a className="btn btn-yes wa-btn" href={waLink} target="_blank" rel="noreferrer">
              ส่งคะแนนทาง WhatsApp
            </a>
            <button type="button" className="mini-btn alt copy-share" onClick={copyShare}>
              <CopyIcon />
              {copied ? "คัดลอกแล้ว!" : "คัดลอกลิงก์คะแนน"}
            </button>
          </div>
        )}
        <button type="button" className="btn btn-rematch" onClick={() => { playClick(); onRematch(); }}>
          แข่งรอบใหม่ (สลับข้อใหม่)
        </button>
        <button type="button" className="again" onClick={() => { playClick(); onHome(); }}>
          กลับหน้าเลือกห้อง
        </button>
      </div>
    </section>
  );
}
