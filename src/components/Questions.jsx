import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import { config } from "../config.js";

export default function Questions({ onDone }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [card, animate] = useAnimate();
  const nextBtn = useRef(null);

  const { questions, praises, quiz } = config;
  const q = questions[index];
  const answered = picked !== null;
  const correct = picked === q.answer;
  const isLast = index + 1 === questions.length;

  const choose = (i) => {
    if (answered) return;
    setPicked(i);
    if (i === q.answer) setScore(score + 1);
    else animate(card.current, { x: [0, -18, 18, -14, 14, -6, 0], rotate: [0, -2, 2, -1, 1, 0, 0] }, { duration: 0.5 });
  };

  // จอเล็ก: เลื่อนให้เห็นคำด่าและปุ่มข้อต่อไป
  useEffect(() => {
    if (!answered) return;
    const t = setTimeout(() => {
      nextBtn.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }, 350);
    return () => clearTimeout(t);
  }, [answered]);

  const next = () => {
    if (isLast) return onDone(score);
    setPicked(null);
    setIndex(index + 1);
  };

  const optionClass = (i) => {
    if (!answered) return "option";
    if (i === q.answer) return "option right";
    return i === picked ? "option wrong" : "option dim";
  };

  return (
    <section className="card" ref={card}>
      <p className="step">ข้อ {index + 1} จาก {questions.length}</p>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.25 }}
        >
          <h1 className="question">{q.question}</h1>
          <div className="options">
            {q.choices.map((c, i) => (
              <motion.button
                key={c}
                className={optionClass(i)}
                onClick={() => choose(i)}
                aria-disabled={answered}
                whileTap={answered ? undefined : { scale: 0.97 }}
              >
                {c}
              </motion.button>
            ))}
          </div>

          <div role="status">
            {answered && (
              <motion.div
                className={correct ? "verdict good" : "verdict bad"}
                initial={{ scale: 0.4, opacity: 0, rotate: -6 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 15 }}
              >
                <b>{correct ? `${quiz.correct} ${praises[index % praises.length]}` : `${quiz.wrong} ${q.roast}`}</b>
                {!correct && <p>{q.explain}</p>}
              </motion.div>
            )}
          </div>

          {answered && (
            <button ref={nextBtn} className="btn btn-yes solo" onClick={next}>
              {isLast ? quiz.last : quiz.next}
            </button>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
