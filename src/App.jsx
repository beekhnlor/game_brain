import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import confetti from "canvas-confetti";
import { config } from "./config.js";
import Head from "./components/Head.jsx";
import Questions from "./components/Questions.jsx";
import Scan from "./components/Scan.jsx";
import RunawayQuestion from "./components/RunawayQuestion.jsx";

const page = {
  initial: { opacity: 0, y: 50, rotate: -2 },
  animate: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 160, damping: 17 } },
  exit: { opacity: 0, y: -40, rotate: 2, transition: { duration: 0.25 } },
};

// ลำดับหน้า: start -> questions -> scan -> result -> bill -> done
export default function App() {
  const [stage, setStage] = useState("start");
  const [score, setScore] = useState(0);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage]);

  const { start, result, bill, done } = config;
  const link = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(config.whatsappText)}`;

  const accept = () => {
    confetti({
      particleCount: 140, spread: 100, origin: { y: 0.7 },
      colors: ["#ff6b7a", "#1c2456", "#ffffff", "#19a7a0"], disableForReducedMotion: true,
    });
    setStage("done");
  };

  const screens = {
    start: (
      <section className="card">
        <Head mode="idle" />
        <h1>{start.title}</h1>
        <p className="note">{start.note}</p>
        <button className="btn btn-yes solo" onClick={() => setStage("questions")}>{start.button}</button>
      </section>
    ),
    questions: (
      <Questions
        onDone={(points) => {
          setScore(points);
          setStage("scan");
        }}
      />
    ),
    scan: <Scan onDone={() => setStage("result")} />,
    result: (
      <section className="card">
        <Head mode="nut" />
        <motion.h1
          className="stamp"
          initial={{ scale: 3, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: -4 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 16 }}
        >
          {result.title}
        </motion.h1>
        <p className="score">{result.score} {score}/{config.questions.length}</p>
        <p className="note">{result.note}</p>
        <button className="btn btn-yes solo" onClick={() => setStage("bill")}>{result.button}</button>
      </section>
    ),
    bill: <RunawayQuestion {...bill} onYes={accept} />,
    done: (
      <section className="card">
        <Head mode="happy" />
        <h1>{done.title}</h1>
        <p className="note">{done.note}</p>
        <a className="btn btn-yes solo" href={link} target="_blank" rel="noreferrer">{done.button}</a>
        <button className="again" onClick={() => setStage("start")}>{done.again}</button>
      </section>
    ),
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        <motion.main key={stage} className="screen" variants={page} initial="initial" animate="animate" exit="exit">
          {screens[stage]}
        </motion.main>
      </AnimatePresence>
    </MotionConfig>
  );
}
