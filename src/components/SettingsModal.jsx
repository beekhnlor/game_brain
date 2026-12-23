import { motion } from "motion/react";
import { LANGS } from "../i18n.js";
import { playClick, playTestChime, speakRoast } from "../sound.js";
import { SoundIcon } from "./Icons.jsx";

const SPEEDS = [
  { value: 0.95, key: "speedSlow" },
  { value: 1.15, key: "speedNormal" },
  { value: 1.32, key: "speedFast" },
];

const THEMES = [
  { id: "sun", key: "themeSun", swatch: "linear-gradient(135deg,#ffcf33,#ff6b7a)" },
  { id: "dark", key: "themeDark", swatch: "linear-gradient(135deg,#10142c,#7de3dc)" },
  { id: "pastel", key: "themePastel", swatch: "linear-gradient(135deg,#ffc8dd,#bde0fe)" },
];

export default function SettingsModal({
  lang,
  t,
  theme,
  muted,
  voiceRate,
  onChangeLang,
  onChangeTheme,
  onToggleMute,
  onChangeVoiceRate,
  onClose,
}) {
  const handleTest = () => {
    if (muted) onToggleMute();
    playTestChime();
    speakRoast(t.testVoiceText, { delay: 280, rate: voiceRate, lang });
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-card settings-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        initial={{ scale: 0.85, y: 18, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="settings-head">
          <h2 id="settings-title">{t.settingsTitle}</h2>
          <button type="button" className="close-x" onClick={() => { playClick(); onClose(); }} aria-label={t.close}>
            ×
          </button>
        </div>

        <div className="setting-group">
          <span className="setting-label">{t.languageLabel}</span>
          <div className="lang-grid">
            {LANGS.map((item) => (
              <button
                key={item.code}
                type="button"
                className={lang === item.code ? "lang-btn active" : "lang-btn"}
                onClick={() => { playClick(); onChangeLang(item.code); }}
              >
                <span className="lang-code">{item.flag}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="setting-group">
          <span className="setting-label">{t.themeLabel}</span>
          <div className="theme-grid">
            {THEMES.map((th) => (
              <button
                key={th.id}
                type="button"
                className={theme === th.id ? "theme-btn active" : "theme-btn"}
                onClick={() => { playClick(); onChangeTheme(th.id); }}
              >
                <span className="theme-swatch" style={{ background: th.swatch }} />
                <span>{t[th.key]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="setting-group">
          <span className="setting-label">{t.soundLabel}</span>
          <button
            type="button"
            className={muted ? "sound-toggle off" : "sound-toggle on"}
            onClick={onToggleMute}
          >
            <SoundIcon muted={muted} />
            <span>{muted ? t.soundOff : t.soundOn}</span>
          </button>
        </div>

        <div className="setting-group">
          <span className="setting-label">{t.speedLabel}</span>
          <div className="speed-pills">
            {SPEEDS.map((sp) => (
              <button
                key={sp.value}
                type="button"
                className={Math.abs(voiceRate - sp.value) < 0.05 ? "count-pill active" : "count-pill"}
                onClick={() => { playClick(); onChangeVoiceRate(sp.value); }}
              >
                {t[sp.key]}
              </button>
            ))}
          </div>
          <button type="button" className="mini-btn alt test-voice-btn" onClick={handleTest}>
            <SoundIcon muted={false} />
            {t.testVoice}
          </button>
        </div>

        <button type="button" className="btn btn-yes solo full-btn" onClick={() => { playClick(); onClose(); }}>
          {t.close}
        </button>
      </motion.div>
    </motion.div>
  );
}
