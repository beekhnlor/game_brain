import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import confetti from "canvas-confetti";
import { config } from "../config.js";
import { getLocalizedQuestion, getText } from "../i18n.js";
import { getVoiceRate, playClick, playCorrect, playTick, playWrong, speakRoast, stopSpeech } from "../sound.js";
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
}) {
  const { questions: defaultQuestions, timeLimit, wrongStreakLimit } = config;
  const t = tProp || getText(lang);
  const { praises, quiz } = t;
  const questions = customQuestions || defaultQuestions;
  const isFriends = Boolean(roomCode);

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null); // null | 0..2 | -1 (หมดเวลา)
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [wrongStreak, setWrongStreak] = useState(0);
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
    totalTimeRef.current += spentThisQuestion();
    const roastText = choiceVal === -1 ? quiz.timeoutRoast : q.roast;
    setPicked(choiceVal);
    shakeCard();
    report(score, index + 1, false);
    const nextStreak = wrongStreak + 1;
    setWrongStreak(nextStreak);

    if (nextStreak >= wrongStreakLimit) {
      clearTimeout(popupTimer.current);
      // รอให้เสียงด่าพูดจบครบประโยคก่อนเด้ง PopUp (มี fallback กันค้างถ้าเบราว์เซอร์ไม่รองรับเสียง)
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
    if (answered || showGiveUp) return;
    if (i === q.answer) {
      stopSpeech();
      playCorrect();
      totalTimeRef.current += spentThisQuestion();
      confetti({
        particleCount: 38,
        spread: 60,
        startVelocity: 24,
        origin: { y: 0.58 },
        colors: ["#8fe3c0", "#19a7a0", "#ffcf33", "#ffffff"],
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
      return onDone(score, totalTimeRef.current);
    }
    setPicked(null);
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

  // นับถอยหลังข้อละ 1 นาที
  useEffect(() => {
    if (answered || showGiveUp) return;
    const t = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [answered, showGiveUp, index]);

  // เสียงเตือนเบาๆ เมื่อใกล้หมดเวลา และนับเป็นตอบผิดเมื่อหมดเวลา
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

  // จอเล็ก: เลื่อนให้เห็นคำด่าและปุ่มข้อต่อไป
  useEffect(() => {
    if (!answered || showGiveUp) return;
    const t = setTimeout(() => {
      nextBtn.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }, 320);
    return () => clearTimeout(t);
  }, [answered, showGiveUp]);

  const optionClass = (i) => {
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
          </div>

          <motion.span
            className={urgent ? "timer-pill urgent" : "timer-pill"}
            animate={urgent ? { scale: [1, 1.07, 1] } : { scale: 1 }}
            transition={urgent ? { duration: 0.55, repeat: Infinity } : { duration: 0.2 }}
            aria-label={`เหลือเวลา ${timeLeft} วินาที`}
          >
            <StopwatchIcon />
            {timeLeft} {quiz.timeUnit}
          </motion.span>
        </div>

        <div className="timer-bar" aria-hidden="true">
          <div
            className={urgent ? "timer-fill urgent" : "timer-fill"}
            style={{ transform: `scaleX(${timeLeft / timeLimit})` }}
          />
        </div>

        <div className="streak-row" aria-label={`${quiz.streakLabel} ${wrongStreak} จาก ${wrongStreakLimit}`}>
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

            <div className="options">
              {q.choices.map((c, i) => {
                const isRight = answered && i === q.answer;
                const isWrongPick = answered && i === picked && i !== q.answer;
                return (
                  <motion.button
                    key={c}
                    className={optionClass(i)}
                    onClick={() => choose(i)}
                    aria-disabled={answered}
                    whileTap={answered ? undefined : { y: 3 }}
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
