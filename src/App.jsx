import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import confetti from "canvas-confetti";
import { config } from "./config.js";
import { getSavedLang, getText, saveLang } from "./i18n.js";
import { getVoiceRate, isMuted, playClick, playFanfare, playTestChime, setMuted, setVoiceRate, stopSpeech } from "./sound.js";
import { buildShuffledQuiz } from "./utils/shuffle.js";
import {
  fetchRoom,
  mergeExternalScore,
  resetRoomScores,
  subscribeRoom,
  updatePlayerProgress,
} from "./utils/roomSync.js";
import Backdrop from "./components/Backdrop.jsx";
import { BrandMark, SettingsIcon, SoundIcon, UserIcon, UsersIcon } from "./components/Icons.jsx";
import Head from "./components/Head.jsx";
import Questions from "./components/Questions.jsx";
import Scan from "./components/Scan.jsx";
import RunawayQuestion from "./components/RunawayQuestion.jsx";
import FriendsLobby from "./components/FriendsLobby.jsx";
import Scoreboard, { ScoreboardTable } from "./components/Scoreboard.jsx";
import SettingsModal from "./components/SettingsModal.jsx";

const page = {
  initial: { opacity: 0, y: 40, rotate: -1.5 },
  animate: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 170, damping: 18 } },
  exit: { opacity: 0, y: -32, rotate: 1.5, transition: { duration: 0.22 } },
};

export default function App() {
  const [stage, setStage] = useState("start");
  const [score, setScore] = useState(0);
  const [muted, setMutedState] = useState(() => isMuted());
  const [lang, setLangState] = useState(() => getSavedLang());
  const [voiceRate, setVoiceRateState] = useState(() => getVoiceRate());
  const [showSettings, setShowSettings] = useState(false);

  // state สำหรับห้องจอยกับเพื่อน
  const [inviteCode, setInviteCode] = useState("");
  const [inviteCount, setInviteCount] = useState(10);
  const [room, setRoom] = useState(null);
  const [playQueue, setPlayQueue] = useState([]);
  const [turnIdx, setTurnIdx] = useState(0);
  const [turnQuestions, setTurnQuestions] = useState([]);
  const [lastPlayer, setLastPlayer] = useState(null);

  const t = getText(lang);

  useEffect(() => {
    saveLang(lang);
    document.title = t.brand;
  }, [lang, t.brand]);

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
    setStage("questions");
  };

  const startFriendsGame = async ({ room: activeRoom, queue, asGuest = false }) => {
    const freshRoom = asGuest
      ? (await fetchRoom(activeRoom.code)) || activeRoom
      : (await resetRoomScores(activeRoom.code, activeRoom.count)) || activeRoom;
    setRoom(freshRoom);
    setPlayQueue(queue);
    setTurnIdx(0);
    setTurnQuestions(buildShuffledQuiz(config.questions, freshRoom.count));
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

  const handleFriendsTurnDone = async (points, totalTime) => {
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
    setTurnQuestions(buildShuffledQuiz(config.questions, room?.count || 10));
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

  const accept = () => {
    playFanfare();
    confetti({
      particleCount: 150, spread: 105, origin: { y: 0.7 },
      colors: ["#ff6b7a", "#1c2456", "#ffffff", "#19a7a0", "#ffcf33"], disableForReducedMotion: true,
    });
    setStage("done");
  };

  const screens = {
    start: (
      <section className="card start-card">
        <Head mode="idle" />
        <h1>{t.brand}</h1>
        <p className="note">{t.pickRoom}</p>

        <div className="room-grid">
          <motion.button
            type="button"
            className="room-card friends"
            whileHover={{ y: -3 }}
            whileTap={{ y: 2 }}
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
            whileHover={{ y: -3 }}
            whileTap={{ y: 2 }}
            onClick={startSolo}
          >
            <div className="room-card-head">
              <UserIcon />
              <span className="room-pill">{config.questions.length} {t.countUnit}</span>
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
        onRematch={handleRematch}
        onHome={goHome}
        t={t}
      />
    ),
    questions: (
      <Questions
        onDone={(points) => {
          setScore(points);
          setStage("scan");
        }}
        lang={lang}
        t={t}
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
          <p className="score">{t.result.score} {score}/{config.questions.length}</p>
          <span className="rank-badge">{rank.label}</span>
        </div>
        <p className="note">{t.result.note}</p>
        <button className="btn btn-yes solo" onClick={() => { playClick(); setStage("bill"); }}>{t.result.button}</button>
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
            muted={muted}
            voiceRate={voiceRate}
            onChangeLang={changeLang}
            onToggleMute={toggleMute}
            onChangeVoiceRate={changeVoiceRate}
            onClose={() => setShowSettings(false)}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
