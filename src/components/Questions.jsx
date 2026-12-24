import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import confetti from "canvas-confetti";
import { config } from "../config.js";
import { getLocalizedQuestion, getText } from "../i18n.js";
import { POWER_UP_COSTS, vibrate } from "../utils/profile.js";
import { getVoiceRate, playClick, playCorrect, playTick, playWrong, speakRoast, stopSpeech } from "../sound.js";
import Head from "./Head.jsx";
import HintArt from "./HintArt.jsx";
import GiveUpModal from "./GiveUpModal.jsx";
import { ScoreboardTable } from "./Scoreboard.jsx";
import { CheckIcon, CrossIcon, SoundIcon, StopwatchIcon, TrophyIcon, UserIcon } from "./Icons.jsx";

const KEYS = ["A", "B", "C"];

export default function Questions({
  onDone,
  customQuestions = null,
  playerName = "",
  roomCode = "",
  leaderboard = null,
  highlightId = "",
  onProgress = null,
  lang = "th",
  t: tProp = null,
  coins = 0,
  onSpendCoins = null,
}) {
  const { questions: defaultQuestions, timeLimit, wrongStreakLimit } = config;
  const t = tProp || getText(lang);
  const { praises, quiz } = t;
  const questions = customQuestions?.length ? customQuestions : defaultQuestions;
  const isFriends = Boolean(roomCode);

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null); // null | 0..2 | -1 (หมดเวลา)
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [wrongStreak, setWrongStreak] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [coinsEarned, setCoinsEarned] = useState(0);
  const [eliminated, setEliminated] = useState([]); // index ของตัวเลือกที่ถูกตัดออก
  const [usedPower, setUsedPower] = useState({ cut: false, time: false });
  const [toast, setToast] = useState(null); // { id, text, kind }
  const [showGiveUp, setShowGiveUp] = useState(false);
  const [showBoard, setShowBoard] = useState(false);
  const [card, animate] = useAnimate();
  const nextBtn = useRef(null);
  const popupTimer = useRef(null);
  const totalTimeRef = useRef(0);
  const questionStartRef = useRef(Date.now());

  const rawQ = questions[index];
  const locQ = getLocalizedQuestion(rawQ, lang);
  const q = rawQ.choiceOrder
    ? {
        ...locQ,
        choices: rawQ.choiceOrder.map((origIdx) => locQ.choices[origIdx]),
        answer: rawQ.answer,
      }
    : locQ;

  const answered = picked !== null;
  const timedOut = picked === -1;
  const correct = picked === q.answer;
  const isLast = index + 1 === questions.length;
  const urgent = !answered && timeLeft <= 10;
  const progressPct = ((index + (answered ? 1 : 0)) / questions.length) * 100;

  const headMode = answered ? (correct ? "happy" : "shock") : urgent ? "sweat" : "think";

  const flashToast = (text, kind = "gold") => {
    const id = Date.now() + Math.random();
    setToast({ id, text, kind });
    setTimeout(() => {
      setToast((cur) => (cur?.id === id ? null : cur));
    }, 1200);
  };

  useEffect(() => {
    questionStartRef.current = Date.now();
  }, [index]);

  const spentThisQuestion = () => Math.min(timeLimit, (Date.now() - questionStartRef.current) / 1000);

  const shakeCard = () => {
    animate(card.current, { x: [0, -16, 16, -12, 12, -5, 0], rotate: [0, -1.6, 1.6, -0.8, 0.8, 0, 0] }, { duration: 0.45 });
  };

  const report = (nextScore, nextAnswered, finished = false) => {
    if (!onProgress) return;
    onProgress({
      score: nextScore,
      answered: nextAnswered,
      total: questions.length,
      totalTime: totalTimeRef.current,
      finished,
    });
  };

  const recordWrong = (choiceVal) => {
    playWrong();
    vibrate([45, 35, 45]);
    totalTimeRef.current += spentThisQuestion();
    const roastText = choiceVal === -1 ? quiz.timeoutRoast : q.roast;
    setPicked(choiceVal);
    setCombo(0);
    shakeCard();
    report(score, index + 1, false);
    const nextStreak = wrongStreak + 1;
    setWrongStreak(nextStreak);

    if (nextStreak >= wrongStreakLimit) {
      clearTimeout(popupTimer.current);
      let opened = false;
      const openPopup = () => {
        if (opened) return;
        opened = true;
        clearTimeout(popupTimer.current);
        popupTimer.current = setTimeout(() => setShowGiveUp(true), 250);
      };
      popupTimer.current = setTimeout(openPopup, 5500);
      speakRoast(roastText, { delay: 380, rate: getVoiceRate(), pitch: 1.0, lang, onEnd: openPopup });
    } else {
      speakRoast(roastText, { delay: 380, rate: getVoiceRate(), pitch: 1.0, lang });
    }
  };

  const choose = (i) => {
    if (answered || showGiveUp || eliminated.includes(i)) return;
    if (i === q.answer) {
      stopSpeech();
      playCorrect();
      vibrate(25);
      totalTimeRef.current += spentThisQuestion();
      const nextCombo = combo + 1;
      const bonus = 10 + Math.min(nextCombo - 1, 5) * 4;
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setCoinsEarned((c) => c + bonus);
      flashToast(nextCombo >= 2 ? `+${bonus} 🪙  ${t.comboBadge(nextCombo)}` : `+${bonus} 🪙`, "gold");
      confetti({
        particleCount: nextCombo >= 3 ? 62 : 36,
        spread: nextCombo >= 3 ? 78 : 58,
        startVelocity: 26,
        origin: { y: 0.56 },
        colors: ["#8fe3c0", "#19a7a0", "#ffcf33", "#ff6b7a", "#ffffff"],
        disableForReducedMotion: true,
      });
      const nextScore = score + 1;
      setPicked(i);
      setScore(nextScore);
      setWrongStreak(0);
      report(nextScore, index + 1, false);
    } else {
      recordWrong(i);
    }
  };

  const advance = () => {
    clearTimeout(popupTimer.current);
    stopSpeech();
    if (isLast) {
      report(score, questions.length, true);
      return onDone(score, totalTimeRef.current, { maxCombo, coinsEarned });
    }
    setPicked(null);
    setEliminated([]);
    setUsedPower({ cut: false, time: false });
    setTimeLeft(timeLimit);
    setIndex((i) => i + 1);
  };

  const next = () => {
    playClick();
    if (wrongStreak >= wrongStreakLimit) {
      clearTimeout(popupTimer.current);
      setShowGiveUp(true);
      return;
    }
    advance();
  };

  const handleContinue = () => {
    playClick();
    setShowGiveUp(false);
    setWrongStreak(0);
    advance();
  };

  // ตัวช่วย Power-ups ใช้เหรียญ
  const spend = (cost) => {
    if (!onSpendCoins) return true;
    if (coins < cost) {
      playWrong();
      flashToast(t.notEnoughCoins, "warn");
      return false;
    }
    onSpendCoins(cost);
    return true;
  };

  const useCut = () => {
    if (answered || usedPower.cut || eliminated.length > 0) return;
    const wrongIdx = q.choices.map((_, i) => i).filter((i) => i !== q.answer);
    if (!wrongIdx.length) return;
    if (!spend(POWER_UP_COSTS.cut)) return;
    playClick();
    const drop = wrongIdx[Math.floor(Math.random() * wrongIdx.length)];
    setEliminated([drop]);
    setUsedPower((u) => ({ ...u, cut: true }));
    flashToast(`✂️ -1`, "teal");
  };

  const useTime = () => {
    if (answered || usedPower.time) return;
    if (!spend(POWER_UP_COSTS.time)) return;
    playClick();
    setTimeLeft((prev) => Math.min(timeLimit + 15, prev + 15));
    setUsedPower((u) => ({ ...u, time: true }));
    flashToast(`⏱ +15${quiz.timeUnit}`, "teal");
  };

  const useSkip = () => {
    if (answered || showGiveUp) return;
    if (!spend(POWER_UP_COSTS.skip)) return;
    playClick();
    totalTimeRef.current += spentThisQuestion();
    report(score, index + 1, isLast);
    flashToast(`⏭ ${t.powerSkip}`, "teal");
    advance();
  };

  // นับถอยหลังข้อละ 1 นาที
  useEffect(() => {
    if (answered || showGiveUp) return;
    const tmr = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(tmr);
  }, [answered, showGiveUp, index]);

  useEffect(() => {
    if (answered || showGiveUp) return;
    if (timeLeft > 0 && timeLeft <= 10) playTick(timeLeft <= 3);
    if (timeLeft === 0) recordWrong(-1);
  }, [timeLeft, answered, showGiveUp]);

  // คีย์ลัด: 1-3 เลือกคำตอบ, Enter ไปข้อต่อไป
  useEffect(() => {
    const onKey = (e) => {
      if (showGiveUp) return;
      if (!answered) {
        if (e.key === "1") choose(0);
        else if (e.key === "2") choose(1);
        else if (e.key === "3") choose(2);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (!showGiveUp) return;
    speakRoast(`${t.giveUp.title} ${t.giveUp.note}`, { delay: 260, rate: getVoiceRate(), pitch: 1.0, lang });
  }, [showGiveUp]);

  useEffect(() => () => {
    clearTimeout(popupTimer.current);
    stopSpeech();
  }, []);

  useEffect(() => {
    if (!answered || showGiveUp) return;
    const tmr = setTimeout(() => {
      nextBtn.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }, 320);
    return () => clearTimeout(tmr);
  }, [answered, showGiveUp]);

  const optionClass = (i) => {
    if (eliminated.includes(i)) return "option eliminated";
    if (!answered) return "option";
    if (i === q.answer) return "option right";
    return i === picked ? "option wrong" : "option dim";
  };

  const verdictTitle = correct
    ? `${quiz.correct} ${praises[index % praises.length]}`
    : timedOut
      ? `${quiz.timeout} ${quiz.timeoutRoast}`
      : `${quiz.wrong} ${q.roast}`;

  return (
    <>
      <section className="card quiz-card" ref={card}>
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              className={`float-toast ${toast.kind}`}
              initial={{ opacity: 0, y: 12, scale: 0.7 }}
              animate={{ opacity: 1, y: -16, scale: 1 }}
              exit={{ opacity: 0, y: -38, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
            >
              {toast.text}
            </motion.div>
          )}
        </AnimatePresence>

        {isFriends && (
          <div className="player-banner">
            <span className="player-chip">
              <UserIcon />
              {t.turnOf} <b>{playerName}</b>
            </span>
            <button
              type="button"
              className="mini-btn board-toggle"
              onClick={() => { playClick(); setShowBoard((b) => !b); }}
            >
              <TrophyIcon />
              {showBoard ? t.hideBoard : `${t.roomPrefix} ${roomCode}`}
            </button>
          </div>
        )}

        <AnimatePresence>
          {showBoard && leaderboard && (
            <motion.div
              className="live-board"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <ScoreboardTable players={leaderboard} highlightId={highlightId} t={t} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="quiz-meta">
          <div className="meta-left">
            <span className="step-pill">{t.stepPrefix} {index + 1} / {questions.length}</span>
            <span className="score-pill">{quiz.scoreLabel} {score}</span>
            {combo >= 2 && (
              <motion.span
                key={combo}
                className="combo-pill"
                initial={{ scale: 0.5, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 14 }}
              >
                🔥 x{combo}
              </motion.span>
            )}
          </div>

          <motion.span
            className={urgent ? "timer-pill urgent" : "timer-pill"}
            animate={urgent ? { scale: [1, 1.07, 1] } : { scale: 1 }}
            transition={urgent ? { duration: 0.55, repeat: Infinity } : { duration: 0.2 }}
            aria-label={`${timeLeft}s`}
          >
            <StopwatchIcon />
            {timeLeft} {quiz.timeUnit}
          </motion.span>
        </div>

        <div className="timer-bar" aria-hidden="true">
          <div
            className={urgent ? "timer-fill urgent" : "timer-fill"}
            style={{ transform: `scaleX(${Math.min(1, timeLeft / timeLimit)})` }}
          />
        </div>

        <div className="quiz-subrow">
          <div className="mini-head-wrap">
            <Head mode={headMode} size={52} />
          </div>
          <div className="streak-row" aria-label={`${quiz.streakLabel} ${wrongStreak}/${wrongStreakLimit}`}>
            <span className="streak-label">{quiz.streakLabel}</span>
            <div className="streak-dots">
              {Array.from({ length: wrongStreakLimit }).map((_, i) => (
                <span
                  key={i}
                  className={
                    i < wrongStreak
                      ? wrongStreak === wrongStreakLimit - 1
                        ? "streak-dot active pulse"
                        : "streak-dot active"
                      : "streak-dot"
                  }
                />
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="question-body"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ duration: 0.22 }}
          >
            <h1 className="question">{q.question}</h1>
            <HintArt name={q.hint} label={quiz.hintLabel} />

            {/* แถบตัวช่วย Power-ups */}
            {!answered && (
              <div className="powerup-row">
                <button
                  type="button"
                  className="power-btn"
                  disabled={usedPower.cut || coins < POWER_UP_COSTS.cut}
                  onClick={useCut}
                >
                  <span>✂️ {t.powerCut}</span>
                  <small>🪙{POWER_UP_COSTS.cut}</small>
                </button>
                <button
                  type="button"
                  className="power-btn"
                  disabled={usedPower.time || coins < POWER_UP_COSTS.time}
                  onClick={useTime}
                >
                  <span>⏱ {t.powerTime}</span>
                  <small>🪙{POWER_UP_COSTS.time}</small>
                </button>
                <button
                  type="button"
                  className="power-btn"
                  disabled={coins < POWER_UP_COSTS.skip}
                  onClick={useSkip}
                >
                  <span>⏭ {t.powerSkip}</span>
                  <small>🪙{POWER_UP_COSTS.skip}</small>
                </button>
              </div>
            )}

            <div className="options">
              {q.choices.map((c, i) => {
                const isElim = eliminated.includes(i);
                const isRight = answered && i === q.answer;
                const isWrongPick = answered && i === picked && i !== q.answer;
                return (
                  <motion.button
                    key={c}
                    className={optionClass(i)}
                    onClick={() => choose(i)}
                    disabled={isElim}
                    aria-disabled={answered || isElim}
                    whileTap={answered || isElim ? undefined : { y: 3 }}
                  >
                    <span className={isRight ? "keycap right" : isWrongPick ? "keycap wrong" : "keycap"}>
                      {isRight ? <CheckIcon /> : isWrongPick ? <CrossIcon /> : KEYS[i]}
                    </span>
                    <span className="option-text">{c}</span>
                  </motion.button>
                );
              })}
            </div>

            <div role="status">
              {answered && (
                <motion.div
                  className={correct ? "verdict good" : "verdict bad"}
                  initial={{ scale: 0.65, opacity: 0, rotate: -3 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 380, damping: 18 }}
                >
                  <b>{verdictTitle}</b>
                  {!correct && (
                    <>
                      <p>{q.explain}</p>
                      <button
                        type="button"
                        className="replay-roast"
                        onClick={() => speakRoast(timedOut ? quiz.timeoutRoast : q.roast, { delay: 80, rate: getVoiceRate(), lang })}
                      >
                        <SoundIcon muted={false} />
                        {t.replayRoast}
                      </button>
                    </>
                  )}
                </motion.div>
              )}
            </div>

            {answered && (
              <button ref={nextBtn} className="btn btn-yes solo" onClick={next}>
                {isLast ? (isFriends ? t.seeRoundScore : quiz.last) : quiz.next}
              </button>
            )}
          </motion.div>
        </AnimatePresence>

        <p className="key-hint">{quiz.keyHint}</p>
      </section>

      <AnimatePresence>
        {showGiveUp && <GiveUpModal onContinue={handleContinue} t={t} />}
      </AnimatePresence>
    </>
  );
}
