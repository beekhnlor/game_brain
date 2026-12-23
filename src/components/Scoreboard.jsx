import { useState } from "react";
import { motion } from "motion/react";
import { playClick } from "../sound.js";
import { buildScoreShareUrl, rankPlayers } from "../utils/roomSync.js";
import { downloadScoreCard } from "../utils/shareCard.js";
import { getText } from "../i18n.js";
import { CopyIcon, TrophyIcon } from "./Icons.jsx";

const MEDALS = ["🥇", "🥈", "🥉"];

export function ScoreboardTable({ players = [], highlightId, t: tProp }) {
  const t = tProp || getText("th");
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
                {p.finished
                  ? t.finishedLabel(Math.round(p.totalTime || 0))
                  : t.answeredLabel(p.answered, p.total)}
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

export default function Scoreboard({ room, lastPlayer, level = 1, bestCombo = 0, theme = "sun", onRematch, onHome, t: tProp }) {
  const t = tProp || getText("th");
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedCard, setSavedCard] = useState(false);

  const ranked = rankPlayers(room?.players || []);
  const winner = ranked[0];
  const loser = ranked.length > 1 ? ranked[ranked.length - 1] : null;
  const isTie = ranked.length > 1 && ranked[0].score === ranked[1].score;
  const sharePlayer = lastPlayer || winner;
  const shareUrl = room?.code && sharePlayer ? buildScoreShareUrl(room.code, sharePlayer) : "";

  const waText = sharePlayer
    ? `${t.brand} (${t.roomPrefix} ${room.code})\n${sharePlayer.name}: ${sharePlayer.score}/${sharePlayer.total}\n${shareUrl}`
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

  const handleSaveCard = async () => {
    if (!sharePlayer || saving) return;
    playClick();
    setSaving(true);
    await downloadScoreCard({
      brand: t.brand,
      playerName: sharePlayer.name,
      score: sharePlayer.score,
      total: sharePlayer.total,
      rankLabel: winner?.id === sharePlayer.id ? `${t.winnerPrefix} ${sharePlayer.name}` : `${t.roomPrefix} ${room?.code}`,
      bestCombo,
      level,
      theme,
      subtitle: `${t.roomPrefix} ${room?.code}`,
    });
    setSaving(false);
    setSavedCard(true);
    setTimeout(() => setSavedCard(false), 2000);
  };

  return (
    <section className="card lb-card">
      <div className="lb-hero">
        <div className="trophy-circle">
          <TrophyIcon />
        </div>
        <span className="step-pill">{t.boardTitle} • {t.roomPrefix} {room?.code}</span>
        <h1>
          {winner
            ? isTie
              ? t.tieTitle
              : `${t.winnerPrefix} ${winner.name}!`
            : t.boardTitle}
        </h1>
        {loser && loser.score < winner.score && (
          <p className="note">{t.loserNote(loser.name)}</p>
        )}
      </div>

      <ScoreboardTable players={ranked} highlightId={lastPlayer?.id} t={t} />

      <div className="lb-actions">
        {sharePlayer && (
          <button type="button" className="mini-btn alt copy-share" onClick={handleSaveCard} disabled={saving}>
            📸 {saving ? t.savingCard : savedCard ? t.cardSaved : t.saveCardBtn}
          </button>
        )}
        {shareUrl && (
          <div className="share-row">
            <a className="btn btn-yes wa-btn" href={waLink} target="_blank" rel="noreferrer">
              {t.shareWa}
            </a>
            <button type="button" className="mini-btn copy-share" onClick={copyShare}>
              <CopyIcon />
              {copied ? t.copied : t.copyScoreLink}
            </button>
          </div>
        )}
        <button type="button" className="btn btn-rematch" onClick={() => { playClick(); onRematch(); }}>
          {t.rematch}
        </button>
        <button type="button" className="again" onClick={() => { playClick(); onHome(); }}>
          {t.backRooms}
        </button>
      </div>
    </section>
  );
}
