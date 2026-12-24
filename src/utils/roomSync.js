// จัดการห้องแข่งกับเพื่อนแบบเรียลไทม์ผ่าน Supabase Postgres + Realtime
// รองรับทั้งเล่นคนละเครื่อง (มือถือ/คอม) และเล่นสลับตาในเครื่องเดียว
import { isCloudEnabled, supabase } from "./supabaseClient.js";
import { generateRoomCode } from "./shuffle.js";

export { isCloudEnabled };

const PREFIX = "brain-scan-room:";
const makeId = () => `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
const storageKey = (code) => `${PREFIX}${String(code).toUpperCase()}`;

const mapPlayer = (row) => ({
  id: row.id,
  name: row.name,
  score: Number(row.score || 0),
  answered: Number(row.answered || 0),
  total: Number(row.total || 10),
  totalTime: Number(row.total_time || 0),
  finished: Boolean(row.finished),
  updatedAt: row.updated_at ? new Date(row.updated_at).getTime() : Date.now(),
});

const mapRoom = (roomRow, playerRows = []) => ({
  code: roomRow.code,
  count: Number(roomRow.count || 10),
  status: roomRow.status || "lobby",
  updatedAt: roomRow.updated_at ? new Date(roomRow.updated_at).getTime() : Date.now(),
  players: playerRows.map(mapPlayer),
});

// ===== Local fallback (ใช้เฉพาะเมื่อไม่ได้ตั้งค่า Supabase) =====
const loadLocalRoom = (code) => {
  try {
    const raw = localStorage.getItem(storageKey(code));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const saveLocalRoom = (room) => {
  const normalized = { ...room, code: room.code.toUpperCase(), updatedAt: Date.now() };
  try {
    localStorage.setItem(storageKey(normalized.code), JSON.stringify(normalized));
  } catch {
    // ignore
  }
  try {
    if (typeof BroadcastChannel !== "undefined") {
      const ch = new BroadcastChannel(storageKey(normalized.code));
      ch.postMessage({ type: "room:update", room: normalized });
      ch.close();
    }
  } catch {
    // ignore
  }
  return normalized;
};

// ===== Helper retry สำหรับกันเน็ตมือถือ/Wi-Fi สะดุด (Failed to fetch) =====
const withRetry = async (fn, retries = 2) => {
  let lastErr = null;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = String(err?.message || "");
      const transient = /failed to fetch|network|timeout/i.test(msg);
      if (!transient || i === retries) throw err;
      await new Promise((r) => setTimeout(r, 450 * (i + 1)));
    }
  }
  throw lastErr;
};

// ===== Public Async API =====
export const fetchRoom = async (code) => {
  const cleanCode = String(code || "").trim().toUpperCase();
  if (!cleanCode) return null;

  if (!isCloudEnabled) return loadLocalRoom(cleanCode);

  return withRetry(async () => {
    const { data: roomRow, error: roomErr } = await supabase
      .from("rooms")
      .select("*")
      .eq("code", cleanCode)
      .maybeSingle();

    if (roomErr) throw roomErr;
    if (!roomRow) return null;

    const { data: playerRows, error: playerErr } = await supabase
      .from("room_players")
      .select("*")
      .eq("room_code", cleanCode)
      .order("updated_at", { ascending: true });

    if (playerErr) throw playerErr;
    return mapRoom(roomRow, playerRows || []);
  });
};

// ===== Global Top 10 Leaderboard (ใช้ตาราง room_players ที่มีอยู่แล้ว ไม่ต้องรัน SQL เพิ่ม!) =====
export const fetchGlobalLeaderboard = async (limit = 10) => {
  if (!isCloudEnabled) return [];
  return withRetry(async () => {
    const { data, error } = await supabase
      .from("room_players")
      .select("id, room_code, name, score, total, total_time, finished, updated_at")
      .eq("finished", true)
      .gt("score", 0)
      .order("score", { ascending: false })
      .order("total_time", { ascending: true })
      .limit(limit);

    if (error) throw error;
    return (data || []).map((r) => ({
      ...mapPlayer(r),
      roomCode: r.room_code,
    }));
  });
};

export const submitSoloGlobalScore = async ({ name, score, total, totalTime }) => {
  if (!isCloudEnabled || !score || score <= 0) return null;
  const cleanName = String(name || "").trim().slice(0, 18);
  if (!cleanName) return null;
  try {
    // ตรวจสอบ/สร้างห้อง GLOBAL อัตโนมัติสำหรับเก็บสถิติโหมดเล่นคนเดียว
    await supabase
      .from("rooms")
      .upsert({ code: "SOLO", count: total, status: "global", updated_at: new Date().toISOString() }, { onConflict: "code" });
    await supabase.from("room_players").insert({
      id: makeId(),
      room_code: "SOLO",
      name: cleanName,
      score,
      answered: total,
      total,
      total_time: Math.round(totalTime || 0),
      finished: true,
      updated_at: new Date().toISOString(),
    });
    return true;
  } catch {
    return false;
  }
};

export const createRoom = async ({ hostName, count = 10 }) => {
  const cleanName = hostName.trim() || "ผู้เล่น 1";
  const playerId = makeId();

  if (!isCloudEnabled) {
    const code = generateRoomCode(4);
    const player = {
      id: playerId, name: cleanName, score: 0, answered: 0, total: count,
      totalTime: 0, finished: false, updatedAt: Date.now(),
    };
    return { room: saveLocalRoom({ code, count, status: "lobby", players: [player] }), player };
  }

  let code = "";
  let createdRoomRow = null;
  for (let attempt = 0; attempt < 5; attempt++) {
    code = generateRoomCode(4);
    const { data, error } = await supabase
      .from("rooms")
      .insert({ code, count, status: "lobby", updated_at: new Date().toISOString() })
      .select()
      .single();
    if (!error && data) {
      createdRoomRow = data;
      break;
    }
    if (error && error.code !== "23505") throw error;
  }
  if (!createdRoomRow) throw new Error("สร้างรหัสห้องไม่สำเร็จ กรุณาลองอีกครั้ง");

  const { data: playerRow, error: playerErr } = await supabase
    .from("room_players")
    .insert({
      id: playerId,
      room_code: code,
      name: cleanName,
      score: 0,
      answered: 0,
      total: count,
      total_time: 0,
      finished: false,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (playerErr) throw playerErr;
  return { room: mapRoom(createdRoomRow, [playerRow]), player: mapPlayer(playerRow) };
};

export const joinRoom = async ({ code, name, count = 10 }) => {
  const cleanCode = String(code || "").trim().toUpperCase();
  const cleanName = name.trim() || "เพื่อน";
  const playerId = makeId();

  if (!isCloudEnabled) {
    let room = loadLocalRoom(cleanCode) || { code: cleanCode, count, status: "lobby", players: [] };
    const player = {
      id: playerId, name: cleanName, score: 0, answered: 0, total: room.count || count,
      totalTime: 0, finished: false, updatedAt: Date.now(),
    };
    room = saveLocalRoom({ ...room, players: [...room.players, player] });
    return { room, player };
  }

  const { data: roomRow, error: roomErr } = await supabase
    .from("rooms")
    .select("*")
    .eq("code", cleanCode)
    .maybeSingle();

  if (roomErr) throw roomErr;
  if (!roomRow) {
    throw new Error(`ไม่พบห้องรหัส "${cleanCode}" กรุณาเช็กรหัสอีกครั้ง`);
  }

  const { data: playerRow, error: playerErr } = await supabase
    .from("room_players")
    .insert({
      id: playerId,
      room_code: cleanCode,
      name: cleanName,
      score: 0,
      answered: 0,
      total: roomRow.count || count,
      total_time: 0,
      finished: false,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (playerErr) throw playerErr;
  const fullRoom = await fetchRoom(cleanCode);
  return { room: fullRoom, player: mapPlayer(playerRow) };
};

export const removePlayer = async (code, playerId) => {
  const cleanCode = String(code || "").trim().toUpperCase();
  if (!isCloudEnabled) {
    const room = loadLocalRoom(cleanCode);
    if (!room) return null;
    return saveLocalRoom({ ...room, players: room.players.filter((p) => p.id !== playerId) });
  }
  const { error } = await supabase.from("room_players").delete().eq("id", playerId);
  if (error) throw error;
  return fetchRoom(cleanCode);
};

export const updateRoomCount = async (code, count) => {
  const cleanCode = String(code || "").trim().toUpperCase();
  if (!isCloudEnabled) {
    const room = loadLocalRoom(cleanCode);
    if (!room) return null;
    return saveLocalRoom({ ...room, count, players: room.players.map((p) => ({ ...p, total: count })) });
  }
  await supabase.from("rooms").update({ count, updated_at: new Date().toISOString() }).eq("code", cleanCode);
  await supabase.from("room_players").update({ total: count, updated_at: new Date().toISOString() }).eq("room_code", cleanCode);
  return fetchRoom(cleanCode);
};

export const resetRoomScores = async (code, count) => {
  const cleanCode = String(code || "").trim().toUpperCase();
  if (!isCloudEnabled) {
    const room = loadLocalRoom(cleanCode);
    if (!room) return null;
    const nextCount = count ?? room.count;
    return saveLocalRoom({
      ...room,
      count: nextCount,
      status: "playing",
      quizSeed: `${cleanCode}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      players: room.players.map((p) => ({
        ...p, score: 0, answered: 0, total: nextCount, totalTime: 0, finished: false, updatedAt: Date.now(),
      })),
    });
  }
  const existing = await fetchRoom(cleanCode);
  const nextCount = count ?? existing?.count ?? 10;
  const now = new Date().toISOString();
  await supabase.from("rooms").update({ count: nextCount, status: "playing", updated_at: now }).eq("code", cleanCode);
  await supabase
    .from("room_players")
    .update({ score: 0, answered: 0, total: nextCount, total_time: 0, finished: false, updated_at: now })
    .eq("room_code", cleanCode);
  return fetchRoom(cleanCode);
};

export const updatePlayerProgress = async ({ code, playerId, score, answered, total, totalTime, finished }) => {
  const cleanCode = String(code || "").trim().toUpperCase();
  if (!isCloudEnabled) {
    const room = loadLocalRoom(cleanCode);
    if (!room) return null;
    return saveLocalRoom({
      ...room,
      players: room.players.map((p) =>
        p.id === playerId
          ? { ...p, score, answered, total, totalTime, finished: Boolean(finished), updatedAt: Date.now() }
          : p
      ),
    });
  }

  const { error } = await supabase
    .from("room_players")
    .update({
      score,
      answered,
      total,
      total_time: Math.round(totalTime || 0),
      finished: Boolean(finished),
      updated_at: new Date().toISOString(),
    })
    .eq("id", playerId);

  if (error) console.error("updatePlayerProgress error:", error);
  return fetchRoom(cleanCode);
};

export const mergeExternalScore = async ({ code, name, score, total, totalTime }) => {
  const cleanCode = String(code || "").trim().toUpperCase();
  const cleanName = String(name || "").trim();
  if (!cleanCode || !cleanName) return null;

  if (!isCloudEnabled) {
    let room = loadLocalRoom(cleanCode) || { code: cleanCode, count: total || 10, status: "done", players: [] };
    const dup = room.players.find((p) => p.name === cleanName && p.score === score && p.total === total && p.totalTime === totalTime);
    if (dup) return room;
    return saveLocalRoom({
      ...room,
      players: [
        ...room.players,
        { id: makeId(), name: cleanName, score: Number(score) || 0, answered: Number(total) || 10, total: Number(total) || 10, totalTime: Number(totalTime) || 0, finished: true, updatedAt: Date.now() },
      ],
    });
  }

  return fetchRoom(cleanCode);
};

export const subscribeRoom = (code, onUpdate) => {
  const cleanCode = String(code || "").trim().toUpperCase();
  if (!cleanCode) return () => {};

  if (!isCloudEnabled) {
    const key = storageKey(cleanCode);
    let ch = null;
    try {
      if (typeof BroadcastChannel !== "undefined") {
        ch = new BroadcastChannel(key);
        ch.onmessage = (e) => {
          if (e.data?.type === "room:update" && e.data.room) onUpdate(e.data.room);
        };
      }
    } catch {
      // ignore
    }
    const onStorage = (e) => {
      if (e.key === key && e.newValue) {
        try { onUpdate(JSON.parse(e.newValue)); } catch { /* ignore */ }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      ch?.close();
      window.removeEventListener("storage", onStorage);
    };
  }

  let active = true;
  const refresh = async () => {
    try {
      const latest = await fetchRoom(cleanCode);
      if (active && latest) onUpdate(latest);
    } catch {
      // ignore transient errors
    }
  };

  const channel = supabase
    .channel(`room-${cleanCode}-${Math.random().toString(36).slice(2, 6)}`)
    .on("postgres_changes", { event: "*", schema: "public", table: "rooms", filter: `code=eq.${cleanCode}` }, refresh)
    .on("postgres_changes", { event: "*", schema: "public", table: "room_players", filter: `room_code=eq.${cleanCode}` }, refresh)
    .subscribe();

  // fallback poll เบาๆ เผื่อเน็ตมือถือหลุด WebSocket ชั่วคราว
  const poll = setInterval(refresh, 4000);

  return () => {
    active = false;
    clearInterval(poll);
    supabase.removeChannel(channel);
  };
};

// เรียงอันดับ: คะแนนตอบถูกมากสุด -> ตอบเสร็จก่อน -> เวลารวมน้อยสุด
export const rankPlayers = (players = []) =>
  [...players].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.finished !== a.finished) return b.finished ? 1 : -1;
    if (b.answered !== a.answered) return b.answered - a.answered;
    return (a.totalTime || 0) - (b.totalTime || 0);
  });

export const buildInviteUrl = (code, count) => {
  const url = new URL(window.location.href.split("?")[0]);
  url.searchParams.set("room", String(code).toUpperCase());
  if (count) url.searchParams.set("count", String(count));
  return url.toString();
};

export const buildScoreShareUrl = (code, player) => {
  const url = new URL(window.location.href.split("?")[0]);
  url.searchParams.set("room", String(code).toUpperCase());
  url.searchParams.set("addName", player.name);
  url.searchParams.set("addScore", String(player.score));
  url.searchParams.set("addTotal", String(player.total));
  url.searchParams.set("addTime", String(Math.round(player.totalTime || 0)));
  return url.toString();
};
