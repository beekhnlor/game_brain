import { useEffect, useState } from "react";
import { config } from "../config.js";
import Head from "./Head.jsx";

// [เปอร์เซ็นต์, เวลา ms] วิ่งเร็วบ้างช้าบ้าง แล้วค้างที่ 99% ให้ลุ้น
const path = [[0, 0], [22, 1200], [46, 2600], [58, 3400], [51, 4000], [72, 5000], [99, 6200], [99, 8400]];

const progressAt = (t) => {
  const i = path.findIndex(([, time]) => time > t);
  if (i === -1) return 99;
  const [p0, t0] = path[i - 1];
  const [p1, t1] = path[i];
  return Math.round(p0 + ((p1 - p0) * (t - t0)) / (t1 - t0));
};

export default function Scan({ onDone, scanSteps }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const begin = performance.now();
    const total = path.at(-1)[1];
    const timer = setInterval(() => {
      const t = performance.now() - begin;
      setPercent(progressAt(t));
      if (t >= total) {
        clearInterval(timer);
        onDone();
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  const steps = scanSteps || config.scanSteps;
  const step = steps.findLast((s) => percent >= s.at);

  return (
    <section className="card">
      <Head mode="scan" />
      <p className="percent">{percent}%</p>
      <div className="bar" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div style={{ transform: `scaleX(${percent / 100})` }} />
      </div>
      <p className="note" role="status">{step.text}</p>
    </section>
  );
}
