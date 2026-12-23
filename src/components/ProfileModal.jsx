import { motion } from "motion/react";
import { AVATAR_IDS, BADGE_DEFS, levelInfo } from "../utils/profile.js";
import { playClick } from "../sound.js";
import Avatar from "./Avatars.jsx";

export default function ProfileModal({ profile, lang = "th", t, onSelectAvatar, onClose }) {
  const lv = levelInfo(profile.xp || 0);
  const badgeName = (b) => (lang === "lo" ? b.lo : lang === "en" ? b.en : b.th);
  const badgeDesc = (b) => (lang === "lo" ? b.descLo : lang === "en" ? b.descEn : b.descTh);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-card profile-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-title"
        initial={{ scale: 0.85, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="settings-head">
          <h2 id="profile-title">{t.profileTitle}</h2>
          <button type="button" className="close-x" onClick={() => { playClick(); onClose(); }} aria-label={t.close}>
            ×
          </button>
        </div>

        <div className="profile-hero">
          <motion.div
            key={profile.avatar}
            className="profile-avatar-ring"
            initial={{ scale: 0.7, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 16 }}
          >
            <Avatar id={profile.avatar} size={64} />
          </motion.div>
          <div className="profile-level-box">
            <div className="profile-level-top">
              <span className="lv-badge">LV.{lv.level}</span>
              <span className="xp-text">{lv.current}/{lv.need} XP</span>
            </div>
            <div className="xp-bar">
              <div className="xp-fill" style={{ width: `${lv.pct}%` }} />
            </div>
          </div>
        </div>

        <div className="mini-stats-grid">
          <div className="mini-stat">
            <span>🪙</span>
            <b>{profile.coins}</b>
            <small>{t.coinsLabel}</small>
          </div>
          <div className="mini-stat">
            <span>🏅</span>
            <b>{profile.bestScore}/{profile.bestTotal}</b>
            <small>{t.bestLabel}</small>
          </div>
          <div className="mini-stat">
            <span>🔥</span>
            <b>x{Math.max(1, profile.bestCombo)}</b>
            <small>{t.comboLabel}</small>
          </div>
          <div className="mini-stat">
            <span>🎮</span>
            <b>{profile.gamesPlayed}</b>
            <small>{t.gamesLabel}</small>
          </div>
        </div>

        <div className="setting-group">
          <span className="setting-label">{t.chooseAvatar}</span>
          <div className="avatar-grid">
            {AVATAR_IDS.map((id) => (
              <motion.button
                key={id}
                type="button"
                className={profile.avatar === id ? "avatar-pick active" : "avatar-pick"}
                whileTap={{ scale: 0.9 }}
                onClick={() => { playClick(); onSelectAvatar(id); }}
                aria-label={id}
              >
                <Avatar id={id} size={42} />
              </motion.button>
            ))}
          </div>
        </div>

        <div className="setting-group">
          <span className="setting-label">
            {t.badgesTitle} ({profile.badges.length}/{BADGE_DEFS.length})
          </span>
          <div className="badges-grid">
            {BADGE_DEFS.map((b) => {
              const unlocked = profile.badges.includes(b.id);
              return (
                <div key={b.id} className={unlocked ? "badge-item unlocked" : "badge-item locked"}>
                  <span className="badge-ico" aria-hidden="true">{b.icon}</span>
                  <b>{badgeName(b)}</b>
                  <small>{badgeDesc(b)}</small>
                </div>
              );
            })}
          </div>
        </div>

        <button type="button" className="btn btn-yes solo full-btn" onClick={() => { playClick(); onClose(); }}>
          {t.close}
        </button>
      </motion.div>
    </motion.div>
  );
}
