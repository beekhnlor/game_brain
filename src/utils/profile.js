// ระบบโปรไฟล์ผู้เล่น: เหรียญ, เลเวล/EXP, สถิติสูงสุด, Avatar, ธีม, และเหรียญตรา Achievements
const PROFILE_KEY = "brain-scan-profile-v1";

export const AVATAR_IDS = ["cat", "fox", "bear", "frog", "bot", "alien"];
export const THEME_IDS = ["sun", "dark", "pastel"];

export const POWER_UP_COSTS = {
  cut: 15,   // ตัดตัวเลือกผิด 1 ข้อ
  time: 10,  // เพิ่มเวลา +15 วิ
  skip: 20,  // ข้ามข้อนี้โดยไม่เสีย streak
};

export const BADGE_DEFS = [
  { id: "first_game", icon: "🎮", th: "ก้าวแรก", lo: "ກ້າວທຳອິດ", en: "First Scan", descTh: "เล่นจบครบ 1 รอบ", descLo: "ຫຼິ້ນຈົບ 1 ຮອບ", descEn: "Finish 1 game" },
  { id: "combo_3", icon: "🔥", th: "ไฟลุก!", lo: "ໄຟລຸກ!", en: "On Fire!", descTh: "ตอบถูกติดกัน 3 ข้อ", descLo: "ຕອບຖືກຕິດກັນ 3 ຂໍ້", descEn: "3-answer combo" },
  { id: "combo_5", icon: "⚡", th: "สายฟ้าฟาด", lo: "ສາຍຟ້າຟາດ", en: "Lightning", descTh: "ตอบถูกติดกัน 5 ข้อ", descLo: "ຕອບຖືກຕິດກັນ 5 ຂໍ້", descEn: "5-answer combo" },
  { id: "smart_15", icon: "🧠", th: "สมองเพชร", lo: "ສະໝອງເພັດ", en: "Big Brain", descTh: "ได้คะแนน 15 ข้อขึ้นไป", descLo: "ໄດ້ຄະແນນ 15 ຂໍ້ຂຶ້ນໄປ", descEn: "Score 15+ correct" },
  { id: "perfect", icon: "👑", th: "เทพเจ้าควิซ", lo: "ເທບເຈົ້າຄວິຊ", en: "Quiz Legend", descTh: "ตอบถูกเต็ม 100%", descLo: "ຕອບຖືກເຕັມ 100%", descEn: "100% perfect score" },
  { id: "champ", icon: "🏆", th: "แชมป์ห้องเพื่อน", lo: "ແຊ້ມຫ້ອງໝູ່", en: "Room Champ", descTh: "ชนะที่ 1 ในห้องเพื่อน", descLo: "ຊະນະທີ 1 ໃນຫ້ອງໝູ່", descEn: "Win 1st in friends" },
  { id: "veteran", icon: "🌟", th: "ขาประจำ", lo: "ຂາປະຈຳ", en: "Veteran", descTh: "เล่นครบ 5 รอบ", descLo: "ຫຼິ້ນຄົບ 5 ຮອບ", descEn: "Play 5 matches" },
  { id: "rich", icon: "💰", th: "เศรษฐีเหรียญ", lo: "ເສດຖີຫຼຽນ", en: "Coin Collector", descTh: "สะสมครบ 200 เหรียญ", descLo: "ສະສົມຄົບ 200 ຫຼຽນ", descEn: "Hold 200+ coins" },
];

export const DEFAULT_PROFILE = {
  name: "",
  avatar: "cat",
  theme: "sun",
  coins: 60, // แจกเหรียญเริ่มต้นให้ลองใช้ตัวช่วยได้เลย
  xp: 0,
  bestScore: 0,
  bestTotal: 20,
  bestCombo: 0,
  gamesPlayed: 0,
  wins: 0,
  badges: [],
};

export const loadProfile = () => {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return { ...DEFAULT_PROFILE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      avatar: AVATAR_IDS.includes(parsed.avatar) ? parsed.avatar : "cat",
      theme: THEME_IDS.includes(parsed.theme) ? parsed.theme : "sun",
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
    };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
};

export const saveProfile = (profile) => {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage errors
  }
  if (typeof document !== "undefined" && profile.theme) {
    document.documentElement.dataset.theme = profile.theme;
  }
  return profile;
};

export const applyTheme = (theme) => {
  const clean = THEME_IDS.includes(theme) ? theme : "sun";
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = clean;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute(
        "content",
        clean === "dark" ? "#10142c" : clean === "pastel" ? "#ffc8dd" : "#ffcf33"
      );
    }
  }
};

// คำนวณเลเวลจาก XP (100 XP ขึ้นไปต่อเลเวล ขยายเล็กน้อยตามระดับ)
export const levelInfo = (xp = 0) => {
  let level = 1;
  let rem = Math.max(0, Math.floor(xp));
  let need = 100;
  while (rem >= need) {
    rem -= need;
    level += 1;
    need = 100 + (level - 1) * 35;
  }
  return { level, current: rem, need, pct: Math.min(100, Math.round((rem / need) * 100)) };
};

// อัปเดตโปรไฟล์หลังจบเกม และคืนรายการเหรียญตราที่เพิ่งปลดล็อกใหม่
export const recordGameResult = (
  prev,
  { score, total, maxCombo = 0, coinsEarned = 0, wonFriends = false, playerName = "" }
) => {
  const xpEarned = score * 12 + maxCombo * 8 + 20 + (wonFriends ? 40 : 0);
  const nextCoins = Math.max(0, (prev.coins || 0) + coinsEarned);
  const nextXp = (prev.xp || 0) + xpEarned;
  const nextGames = (prev.gamesPlayed || 0) + 1;
  const nextWins = (prev.wins || 0) + (wonFriends ? 1 : 0);
  const nextBestCombo = Math.max(prev.bestCombo || 0, maxCombo);

  const prevRatio = prev.bestTotal ? prev.bestScore / prev.bestTotal : 0;
  const curRatio = total ? score / total : 0;
  const isNewBest = score > prev.bestScore || (score === prev.bestScore && curRatio > prevRatio);

  const unlocked = new Set(prev.badges || []);
  const newlyUnlocked = [];
  const tryUnlock = (id, cond) => {
    if (cond && !unlocked.has(id)) {
      unlocked.add(id);
      newlyUnlocked.push(id);
    }
  };

  tryUnlock("first_game", nextGames >= 1);
  tryUnlock("combo_3", nextBestCombo >= 3);
  tryUnlock("combo_5", nextBestCombo >= 5);
  tryUnlock("smart_15", score >= 15);
  tryUnlock("perfect", total > 0 && score === total);
  tryUnlock("champ", nextWins >= 1);
  tryUnlock("veteran", nextGames >= 5);
  tryUnlock("rich", nextCoins >= 200);

  const prevLv = levelInfo(prev.xp || 0).level;
  const nextLv = levelInfo(nextXp).level;

  const updated = saveProfile({
    ...prev,
    name: playerName || prev.name,
    coins: nextCoins,
    xp: nextXp,
    bestScore: isNewBest ? score : prev.bestScore,
    bestTotal: isNewBest ? total : prev.bestTotal,
    bestCombo: nextBestCombo,
    gamesPlayed: nextGames,
    wins: nextWins,
    badges: [...unlocked],
  });

  return {
    profile: updated,
    xpEarned,
    coinsEarned,
    leveledUp: nextLv > prevLv,
    newLevel: nextLv,
    isNewBest,
    newlyUnlocked,
  };
};

export const vibrate = (pattern) => {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  } catch {
    // ignore on unsupported browsers
  }
};
