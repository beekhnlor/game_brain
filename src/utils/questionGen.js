// สุ่มชุดคำถามความรู้รอบตัวใหม่ทุกตา ไม่มีข้อคิดเลข
import { config } from "../config.js";
import { TRIVIA_BANK } from "../data/triviaBank.js";
import { TRIVIA_BANK_2 } from "../data/triviaBank2.js";
import { TRIVIA_BANK_3 } from "../data/triviaBank3.js";
import { TRIVIA_BANK_4 } from "../data/triviaBank4.js";
import { TRIVIA_BANK_5 } from "../data/triviaBank5.js";
import { TRIVIA_BANK_6 } from "../data/triviaBank6.js";
import { TRIVIA_BANK_7 } from "../data/triviaBank7.js";
import { TRIVIA_BANK_8 } from "../data/triviaBank8.js";
import { TRIVIA_BANK_9 } from "../data/triviaBank9.js";
import { TRIVIA_BANK_10 } from "../data/triviaBank10.js";
import { buildFreshQuiz, shuffle } from "./shuffle.js";

export function hashSeed(input) {
  const str = String(input ?? "");
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let t = seed >>> 0;
  return function rng() {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng(list, rng) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function triviaPool() {
  return [
    ...config.questions,
    ...TRIVIA_BANK,
    ...TRIVIA_BANK_2,
    ...TRIVIA_BANK_3,
    ...TRIVIA_BANK_4,
    ...TRIVIA_BANK_5,
    ...TRIVIA_BANK_6,
    ...TRIVIA_BANK_7,
    ...TRIVIA_BANK_8,
    ...TRIVIA_BANK_9,
    ...TRIVIA_BANK_10,
  ];
}

export function roomQuizSeed(room) {
  if (!room) return `solo:${Date.now()}`;
  if (room.quizSeed) return String(room.quizSeed);
  return `${room.code || "ROOM"}:${room.updatedAt || 0}:${room.count || 10}`;
}

export function buildPlayQuiz({
  count = config.soloCount || 20,
  seed = null,
  markSeen = true,
} = {}) {
  const pool = triviaPool();
  const limit = Math.max(1, Math.min(count, pool.length));

  if (seed != null) {
    const rng = mulberry32(hashSeed(seed));
    return shuffleWithRng(pool, rng).slice(0, limit);
  }

  const picked = buildFreshQuiz(pool, limit, { markSeen });
  return shuffle(picked.map((q) => {
    const orig = pool.find((item) => item.hint === q.hint) || q;
    return { ...orig };
  }));
}
