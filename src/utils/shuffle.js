// สุ่มลำดับข้อและตัวเลือก A/B/C แบบ Fisher-Yates
export function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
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

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function generateRoomCode(len = 4) {
  let code = "";
  for (let i = 0; i < len; i++) {
    code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return code;
}
