// สุ่มลำดับข้อและตัวเลือก A/B/C แบบ Fisher-Yates + ระบบหมุนเวียนคำถามไม่ซ้ำรอบเดิม
const SEEN_KEY = "brain-scan-seen-hints-v1";
const LAST_KEY = "brain-scan-last-hints-v1";

export function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const readList = (key) => {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeList = (key, arr) => {
  try {
    localStorage.setItem(key, JSON.stringify(arr));
  } catch {
    // ignore storage errors
  }
};

export function getSeenCount() {
  return readList(SEEN_KEY).length;
}

export function resetSeenQuestions() {
  writeList(SEEN_KEY, []);
  writeList(LAST_KEY, []);
}

export function markQuestionsSeen(questions = []) {
  const seen = new Set(readList(SEEN_KEY));
  const roundHints = questions.map((q) => q.hint).filter(Boolean);
  roundHints.forEach((h) => seen.add(h));
  writeList(SEEN_KEY, [...seen]);
  writeList(LAST_KEY, roundHints);
}

// คืนชุดคำถามที่สลับทั้งลำดับข้อและตำแหน่งตัวเลือก พร้อมปรับ index answer ให้ตรงเสมอ
export function buildShuffledQuiz(questions, count = questions.length) {
  const limit = Math.max(1, Math.min(count, questions.length));
  return shuffle(questions)
    .slice(0, limit)
    .map((q) => {
      const tagged = q.choices.map((text, idx) => ({ text, idx, isCorrect: idx === q.answer }));
      const mixed = shuffle(tagged);
      return {
        ...q,
        choices: mixed.map((c) => c.text),
        choiceOrder: mixed.map((c) => c.idx),
        answer: mixed.findIndex((c) => c.isCorrect),
      };
    });
}

// สร้างชุดคำถามใหม่ที่ "ไม่ซ้ำรอบเดิม" เหมือนเกมจริง:
// 1) ดึงข้อที่ยังไม่เคยเจอมาก่อนเป็นอันดับแรก
// 2) ถ้าเคยเล่นครบทุกข้อแล้ว จะรีเซ็ตรอบใหม่โดยเว้นข้อจากรอบล่าสุดไว้ท้ายสุด
export function buildFreshQuiz(questions, count = 20, { markSeen = true } = {}) {
  const limit = Math.max(1, Math.min(count, questions.length));
  const seenSet = new Set(readList(SEEN_KEY));
  const lastSet = new Set(readList(LAST_KEY));

  let unseen = questions.filter((q) => !seenSet.has(q.hint));
  let picked = [];

  if (unseen.length >= limit) {
    picked = shuffle(unseen).slice(0, limit);
  } else {
    // ใช้ข้อที่ยังไม่เคยเล่นให้หมดก่อน แล้วเติมที่เหลือจากข้อที่ไม่ใช่รอบล่าสุด
    picked = shuffle(unseen);
    const need = limit - picked.length;
    const pickedHints = new Set(picked.map((q) => q.hint));
    const freshPool = questions.filter((q) => !pickedHints.has(q.hint) && !lastSet.has(q.hint));
    const fallbackPool = questions.filter((q) => !pickedHints.has(q.hint) && lastSet.has(q.hint));
    picked = picked.concat(shuffle(freshPool).slice(0, need));
    if (picked.length < limit) {
      picked = picked.concat(shuffle(fallbackPool).slice(0, limit - picked.length));
    }
    // ครบรอบคลังคำถามแล้ว รีเซ็ตให้รอบถัดไปเริ่มหมุนเวียนใหม่
    if (markSeen) {
      writeList(SEEN_KEY, []);
    }
  }

  const finalQuiz = shuffle(picked).map((q) => {
    const tagged = q.choices.map((text, idx) => ({ text, idx, isCorrect: idx === q.answer }));
    const mixed = shuffle(tagged);
    return {
      ...q,
      choices: mixed.map((c) => c.text),
      choiceOrder: mixed.map((c) => c.idx),
      answer: mixed.findIndex((c) => c.isCorrect),
    };
  });

  if (markSeen) {
    const updatedSeen = new Set(unseen.length >= limit ? seenSet : []);
    finalQuiz.forEach((q) => updatedSeen.add(q.hint));
    writeList(SEEN_KEY, [...updatedSeen]);
    writeList(LAST_KEY, finalQuiz.map((q) => q.hint));
  }

  return finalQuiz;
}

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function generateRoomCode(len = 4) {
  let code = "";
  for (let i = 0; i < len; i++) {
    code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return code;
}
