import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import confetti from "canvas-confetti";
import { config } from "./config.js";
import { getSavedLang, getText, saveLang } from "./i18n.js";
import {
  applyTheme,
  BADGE_DEFS,
  levelInfo,
  loadProfile,
  recordGameResult,
  saveProfile,
} from "./utils/profile.js";
import { downloadScoreCard } from "./utils/shareCard.js";
import {
  getVoiceRate,
  isMuted,
  playClick,
  playFanfare,
  playTestChime,
  setMuted,
  setVoiceRate,
  stopSpeech,
} from "./sound.js";
import { buildShuffledQuiz } from "./utils/shuffle.js";
import { buildPlayQuiz, roomQuizSeed } from "./utils/questionGen.js";
import {
  fetchRoom,
  mergeExternalScore,
  rankPlayers,
  resetRoomScores,
  submitSoloGlobalScore,
  subscribeRoom,
  updatePlayerProgress,
} from "./utils/roomSync.js";
import Backdrop from "./components/Backdrop.jsx";
import Avatar from "./components/Avatars.jsx";
import { BrandMark, SettingsIcon, SoundIcon, TrophyIcon, UserIcon, UsersIcon } from "./components/Icons.jsx";
import Head from "./components/Head.jsx";
import Questions from "./components/Questions.jsx";
import Scan from "./components/Scan.jsx";
import RunawayQuestion from "./components/RunawayQuestion.jsx";
import FriendsLobby from "./components/FriendsLobby.jsx";
import Scoreboard, { ScoreboardTable } from "./components/Scoreboard.jsx";
import SettingsModal from "./components/SettingsModal.jsx";
import ProfileModal from "./components/ProfileModal.jsx";
import GlobalBoardModal from "./components/GlobalBoardModal.jsx";

const page = {
  initial: { opacity: 0, y: 36, rotate: -1.2 },
  animate: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 175, damping: 18 } },
  exit: { opacity: 0, y: -28, rotate: 1.2, transition: { duration: 0.2 } },
};

export default function App() {
  const [stage, setStage] = useState("start");
  const [score, setScore] = useState(0);
  const [soloTime, setSoloTime] = useState(0);
  const [lastReward, setLastReward] = useState(null); // { xpEarned, coinsEarned, leveledUp, newLevel, isNewBest, newlyUnlocked }
  const [muted, setMutedState] = useState(() => isMuted());
  const [lang, setLangState] = useState(() => getSavedLang());
  const [voiceRate, setVoiceRateState] = useState(() => getVoiceRate());
  const [profile, setProfile] = useState(() => loadProfile());
  const [showSettings, setShowSettings] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showGlobal, setShowGlobal] = useState(false);
  const [savingCard, setSavingCard] = useState(false);
  const [globalName, setGlobalName] = useState(() => loadProfile().name || "");
  const [globalPosted, setGlobalPosted] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);

  // state สำหรับห้องจอยกับเพื่อน
  const [inviteCode, setInviteCode] = useState("");
  const [inviteCount, setInviteCount] = useState(10);
  const [room, setRoom] = useState(null);
  const [playQueue, setPlayQueue] = useState([]);
  const [turnIdx, setTurnIdx] = useState(0);
  const [turnQuestions, setTurnQuestions] = useState([]);
  const [soloQuestions, setSoloQuestions] = useState([]);
  const [friendsQuiz, setFriendsQuiz] = useState([]);
  const [lastPlayer, setLastPlayer] = useState(null);

  const t = getText(lang);
  const lv = levelInfo(profile.xp || 0);

  useEffect(() => {
    saveLang(lang);
    document.title = t.brand;
  }, [lang, t.brand]);

  useEffect(() => {
    applyTheme(profile.theme);
  }, [profile.theme]);

  // จับ event สำหรับปุ่มติดตั้งแอป PWA บนมือถือ/Chrome
  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", onBeforeInstall);
  }, []);

  // อ่านพารามิเตอร์ลิงก์เชิญหรือแชร์คะแนนตอนเปิดเว็บ
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rCode = params.get("room");
    const addName = params.get("addName");
    if (rCode && addName) {
      mergeExternalScore({
        code: rCode,
        name: addName,
        score: Number(params.get("addScore") || 0),
        total: Number(params.get("addTotal") || 10),
        totalTime: Number(params.get("addTime") || 0),
      }).then((merged) => {
        if (merged) {
          setRoom(merged);
          setStage("friends_result");
        }
      });
      window.history.replaceState({}, "", window.location.pathname);
    } else if (rCode) {
      setInviteCode(rCode.toUpperCase());
      const c = Number(params.get("count"));
      if ([10, 15, 20].includes(c)) setInviteCount(c);
      setStage("friends_lobby");
    }
  }, []);

  useEffect(() => {
    if (!room?.code) return;
    return subscribeRoom(room.code, (nextRoom) => setRoom(nextRoom));
  }, [room?.code]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage, turnIdx]);

  const link = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(t.whatsappText)}`;
  const rank = t.ranks.findLast((r) => score >= r.min) ?? t.ranks[0];
  const currentPlayer = playQueue[turnIdx] || null;
  const nextPlayer = playQueue[turnIdx + 1] || null;

  const toggleMute = () => {
    const next = setMuted(!muted);
    setMutedState(next);
    if (!next) playTestChime();
  };

  const changeLang = (code) => {
    stopSpeech();
    setLangState(code);
  };

  const changeTheme = (themeId) => {
    applyTheme(themeId);
    setProfile((prev) => saveProfile({ ...prev, theme: themeId }));
  };

  const changeAvatar = (avatarId) => {
    setProfile((prev) => saveProfile({ ...prev, avatar: avatarId }));
  };

  const spendCoins = (amount) => {
    setProfile((prev) => saveProfile({ ...prev, coins: Math.max(0, (prev.coins || 0) - amount) }));
  };

  const changeVoiceRate = (val) => {
    setVoiceRateState(setVoiceRate(val));
  };

  const goHome = () => {
    stopSpeech();
    playClick();
    setStage("start");
  };

  const startSolo = () => {
    playClick();
    setScore(0);
    setSoloTime(0);
    setGlobalPosted(false);
    setLastReward(null);
    const quiz = buildPlayQuiz({ count: config.soloCount || 20 });
    setSoloQuestions(buildShuffledQuiz(quiz, quiz.length));
    setStage("questions");
  };

  const handleInstall = async () => {
    if (!installPrompt) return;
    playClick();
    installPrompt.prompt();
    await installPrompt.userChoice.catch(() => {});
    setInstallPrompt(null);
  };

  const startFriendsGame = async ({ room: activeRoom, queue, asGuest = false }) => {
    const freshRoom = asGuest
      ? (await fetchRoom(activeRoom.code)) || activeRoom
      : (await resetRoomScores(activeRoom.code, activeRoom.count)) || activeRoom;
    setRoom(freshRoom);
    setPlayQueue(queue);
    setTurnIdx(0);
    const quiz = buildPlayQuiz({
      count: freshRoom.count,
      seed: roomQuizSeed(freshRoom),
      markSeen: false,
    });
    setFriendsQuiz(quiz);
    setTurnQuestions(buildShuffledQuiz(quiz, quiz.length));
    setStage("friends_play");
  };

  const handleFriendsProgress = async ({ score: s, answered, total, totalTime, finished }) => {
    if (!room?.code || !currentPlayer) return;
    const updated = await updatePlayerProgress({
      code: room.code,
      playerId: currentPlayer.id,
      score: s,
      answered,
      total,
      totalTime,
      finished,
    });
    if (updated) setRoom(updated);
  };

  const handleFriendsTurnDone = async (points, totalTime, meta = {}) => {
    if (!currentPlayer || !room?.code) return;
    const updated = await updatePlayerProgress({
      code: room.code,
      playerId: currentPlayer.id,
      score: points,
      answered: turnQuestions.length,
      total: turnQuestions.length,
      totalTime,
      finished: true,
    });
    if (updated) setRoom(updated);
    const rankedAfter = rankPlayers(updated?.players || room.players || []);
    const wonFriends = rankedAfter.length > 1 && rankedAfter[0]?.id === currentPlayer.id && rankedAfter[0]?.score > rankedAfter[1]?.score;
    const reward = recordGameResult(profile, {
      score: points,
      total: turnQuestions.length,
      maxCombo: meta.maxCombo || 0,
      coinsEarned: meta.coinsEarned || 0,
      wonFriends,
      playerName: currentPlayer.name,
    });
    setProfile(reward.profile);
    setLastReward(reward);

    setLastPlayer({
      ...currentPlayer,
      score: points,
      total: turnQuestions.length,
      totalTime,
      finished: true,
    });

    if (turnIdx + 1 < playQueue.length) {
      playFanfare();
      setStage("friends_handoff");
    } else {
      playFanfare();
      confetti({
        particleCount: 150, spread: 105, origin: { y: 0.65 },
        colors: ["#ff6b7a", "#1c2456", "#ffffff", "#19a7a0", "#ffcf33"], disableForReducedMotion: true,
      });
      setStage("friends_result");
    }
  };

  const startNextTurn = () => {
    playClick();
    setTurnIdx((i) => i + 1);
    const quiz = friendsQuiz.length
      ? friendsQuiz
      : buildPlayQuiz({ count: room?.count || 10, seed: roomQuizSeed(room), markSeen: false });
    setTurnQuestions(buildShuffledQuiz(quiz, quiz.length));
    setStage("friends_play");
  };

  const handleRematch = async () => {
    if (!room) return setStage("friends_lobby");
    const latest = (await fetchRoom(room.code)) || room;
    const queue = playQueue.length
      ? latest.players.filter((p) => playQueue.some((q) => q.id === p.id))
      : latest.players.slice(0, 1);
    await startFriendsGame({ room: latest, queue: queue.length ? queue : latest.players.slice(0, 1) });
  };

  const handlePostGlobal = async (e) => {
    e.preventDefault();
    const clean = globalName.trim();
    if (!clean || globalPosted) return;
    playClick();
    setProfile((prev) => saveProfile({ ...prev, name: clean }));
    await submitSoloGlobalScore({
      name: clean,
      score,
      total: soloQuestions.length || config.soloCount,
      totalTime: soloTime,
    });
    setGlobalPosted(true);
  };

  const handleSaveSoloCard = async () => {
    if (savingCard) return;
    playClick();
    setSavingCard(true);
    await downloadScoreCard({
      brand: t.brand,
      playerName: profile.name || globalName || "Player",
      score,
      total: soloQuestions.length || config.soloCount,
      rankLabel: rank.label,
      bestCombo: profile.bestCombo,
      level: lv.level,
      theme: profile.theme,
      subtitle: `${t.result.score} ${score}/${soloQuestions.length || config.soloCount}`,
    });
    setSavingCard(false);
  };

  const accept = () => {
    playFanfare();
    confetti({
      particleCount: 150, spread: 105, origin: { y: 0.7 },
      colors: ["#ff6b7a", "#1c2456", "#ffffff", "#19a7a0", "#ffcf33"], disableForReducedMotion: true,
    });
    setStage("done");
  };

  const badgeLabel = (id) => {
    const def = BADGE_DEFS.find((b) => b.id === id);
    if (!def) return id;
    return `${def.icon} ${lang === "lo" ? def.lo : lang === "en" ? def.en : def.th}`;
  };

  const screens = {
    start: (
      <section className="card start-card">
        {/* แถบโปรไฟล์และสถิติสไตล์แอป Play Store */}
        <div className="home-hud">
          <button
            type="button"
            className="profile-pill"
            onClick={() => { playClick(); setShowProfile(true); }}
          >
            <Avatar id={profile.avatar} size={32} />
            <div className="profile-pill-meta">
              <span className="lv-mini">LV.{lv.level}</span>
              <div className="xp-mini-bar"><div style={{ width: `${lv.pct}%` }} /></div>
            </div>
          </button>

          <div className="hud-right">
            <button
              type="button"
              className="coin-pill"
              onClick={() => { playClick(); setShowProfile(true); }}
              title={t.coinsLabel}
            >
              🪙 {profile.coins}
            </button>
            <button
              type="button"
              className="rank-icon-btn"
              onClick={() => { playClick(); setShowGlobal(true); }}
              aria-label={t.globalBoardTitle}
              title={t.globalBoardTitle}
            >
              <TrophyIcon />
            </button>
          </div>
        </div>

        <Head mode="idle" />
        <h1>{t.brand}</h1>
        <p className="note">{t.pickRoom}</p>

        <div className="room-grid">
          <motion.button
            type="button"
            className="room-card friends"
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ y: 2, scale: 0.99 }}
            onClick={() => { playClick(); setStage("friends_lobby"); }}
          >
            <div className="room-card-head">
              <UsersIcon />
              <span className="room-pill hot">{t.friendsHot}</span>
            </div>
            <h2>{t.friendsTitle}</h2>
            <p>{t.friendsDesc}</p>
          </motion.button>

          <motion.button
            type="button"
            className="room-card solo-mode"
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ y: 2, scale: 0.99 }}
            onClick={startSolo}
          >
            <div className="room-card-head">
              <UserIcon />
              <span className="room-pill">{config.soloCount} {t.countUnit}</span>
            </div>
            <h2>{t.soloTitle}</h2>
            <p>{t.soloDesc}</p>
          </motion.button>
        </div>

        <div className="meta-chips">
          {t.chips.map((chip) => (
            <span key={chip} className="chip">{chip}</span>
          ))}
        </div>

        {installPrompt && (
          <button type="button" className="install-btn" onClick={handleInstall}>
            📲 {t.installHint}
          </button>
        )}
      </section>
    ),
    friends_lobby: (
      <FriendsLobby
        initialCode={inviteCode}
        initialCount={inviteCount}
        onBack={goHome}
        onStartGame={startFriendsGame}
        onOpenBoard={(r) => {
          setRoom(r);
          setStage("friends_result");
        }}
        t={t}
      />
    ),
    friends_play: (
      <Questions
        key={`${room?.code}-${currentPlayer?.id}-${turnIdx}`}
        customQuestions={turnQuestions}
        playerName={currentPlayer?.name || "Player"}
        roomCode={room?.code || ""}
        leaderboard={room?.players || []}
        highlightId={currentPlayer?.id || ""}
        onProgress={handleFriendsProgress}
        onDone={handleFriendsTurnDone}
        lang={lang}
        t={t}
        coins={profile.coins}
        onSpendCoins={spendCoins}
      />
    ),
    friends_handoff: (
      <section className="card lb-card">
        <span className="step-pill">{t.handoffDone(lastPlayer?.name || "")}</span>
        <h1 className="handoff-score">{t.handoffScore(lastPlayer?.score || 0, lastPlayer?.total || 0)}</h1>
        <p className="note">{t.latestBoard}</p>
        <ScoreboardTable players={room?.players || []} highlightId={lastPlayer?.id} t={t} />
        <button type="button" className="btn btn-yes solo full-btn" onClick={startNextTurn}>
          {t.passDevice(nextPlayer?.name || "")}
        </button>
      </section>
    ),
    friends_result: (
      <Scoreboard
        room={room}
        lastPlayer={lastPlayer}
        level={lv.level}
        bestCombo={profile.bestCombo}
        theme={profile.theme}
        onRematch={handleRematch}
        onHome={goHome}
        t={t}
      />
    ),
    questions: (
      <Questions
        customQuestions={soloQuestions}
        onDone={(points, totalTime, meta = {}) => {
          setScore(points);
          setSoloTime(totalTime || 0);
          const reward = recordGameResult(profile, {
            score: points,
            total: soloQuestions.length || config.soloCount,
            maxCombo: meta.maxCombo || 0,
            coinsEarned: meta.coinsEarned || 0,
          });
          setProfile(reward.profile);
          setLastReward(reward);
          setStage("scan");
        }}
        lang={lang}
        t={t}
        coins={profile.coins}
        onSpendCoins={spendCoins}
      />
    ),
    scan: (
      <Scan
        scanSteps={t.scanSteps}
        onDone={() => {
          playFanfare();
          setStage("result");
        }}
      />
    ),
    result: (
      <section className="card">
        <Head mode="nut" />
        <motion.h1
          className="stamp"
          initial={{ scale: 3, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: -4 }}
          transition={{ delay: 0.45, type: "spring", stiffness: 260, damping: 16 }}
        >
          {t.result.title}
        </motion.h1>

        <div className="result-stats">
          <p className="score">{t.result.score} {score}/{soloQuestions.length || config.soloCount}</p>
          <span className="rank-badge">{rank.label}</span>

          {lastReward && (
            <div className="reward-chips">
              <span className="reward-pill">+🪙{lastReward.coinsEarned}</span>
              <span className="reward-pill xp">+{lastReward.xpEarned} XP</span>
              {lastReward.isNewBest && <span className="reward-pill best">{t.newBestBadge}</span>}
              {lastReward.leveledUp && <span className="reward-pill lvup">{t.levelUpBadge(lastReward.newLevel)}</span>}
            </div>
          )}

          {lastReward?.newlyUnlocked?.length > 0 && (
            <div className="unlocked-box">
              <small>{t.unlockedBadge}</small>
              <div className="unlocked-list">
                {lastReward.newlyUnlocked.map((id) => (
                  <span key={id} className="unlocked-pill">{badgeLabel(id)}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <p className="note">{t.result.note}</p>

        {/* ส่งคะแนนขึ้นตาราง Top 10 */}
        <form className="submit-global-row" onSubmit={handlePostGlobal}>
          <input
            type="text"
            maxLength={18}
            placeholder={t.submitNamePlaceholder}
            value={globalName}
            disabled={globalPosted}
            onChange={(e) => setGlobalName(e.target.value)}
          />
          <button type="submit" className="mini-btn alt" disabled={globalPosted || !globalName.trim()}>
            {globalPosted ? t.submittedGlobal : t.submitGlobalBtn}
          </button>
        </form>

        <div className="result-btns">
          <button type="button" className="mini-btn copy-share" onClick={handleSaveSoloCard} disabled={savingCard}>
            📸 {savingCard ? t.savingCard : t.saveCardBtn}
          </button>
          <button className="btn btn-yes solo full-btn" onClick={() => { playClick(); setStage("bill"); }}>
            {t.result.button}
          </button>
        </div>
      </section>
    ),
    bill: <RunawayQuestion {...t.bill} teases={t.noTeases} onYes={accept} />,
    done: (
      <section className="card">
        <Head mode="happy" />
        <h1>{t.done.title}</h1>
        <p className="note">{t.done.note}</p>
        <a className="btn btn-yes solo" href={link} target="_blank" rel="noreferrer">{t.done.button}</a>
        <button className="again" onClick={goHome}>{t.done.again}</button>
      </section>
    ),
  };

  return (
    <MotionConfig reducedMotion="user">
      <Backdrop />
      <header className="topbar">
        <button type="button" className="brand brand-btn" onClick={goHome} title={t.home}>
          <BrandMark />
          <span>{t.brand}</span>
        </button>
        <div className="topbar-actions">
          <button
            className="icon-btn"
            onClick={() => { playClick(); setShowSettings(true); }}
            aria-label={t.settingsTitle}
            title={t.settingsTitle}
          >
            <SettingsIcon />
          </button>
          <button
            className="icon-btn"
            onClick={toggleMute}
            aria-label={muted ? t.soundOff : t.soundOn}
            title={muted ? t.soundOff : t.soundOn}
          >
            <SoundIcon muted={muted} />
          </button>
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.main
          key={`${stage}-${turnIdx}`}
          className="screen"
          variants={page}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {screens[stage]}
        </motion.main>
      </AnimatePresence>

      <AnimatePresence>
        {showSettings && (
          <SettingsModal
            lang={lang}
            t={t}
            theme={profile.theme}
            muted={muted}
            voiceRate={voiceRate}
            onChangeLang={changeLang}
            onChangeTheme={changeTheme}
            onToggleMute={toggleMute}
            onChangeVoiceRate={changeVoiceRate}
            onClose={() => setShowSettings(false)}
          />
        )}
        {showProfile && (
          <ProfileModal
            profile={profile}
            lang={lang}
            t={t}
            onSelectAvatar={changeAvatar}
            onClose={() => setShowProfile(false)}
          />
        )}
        {showGlobal && (
          <GlobalBoardModal
            t={t}
            localBest={profile.bestScore}
            onClose={() => setShowGlobal(false)}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
