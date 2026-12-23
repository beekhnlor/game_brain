import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { playClick } from "../sound.js";
import {
  buildInviteUrl,
  createRoom,
  fetchRoom,
  isCloudEnabled,
  joinRoom,
  removePlayer,
  subscribeRoom,
  updateRoomCount,
} from "../utils/roomSync.js";
import { ArrowLeftIcon, CopyIcon, ShuffleIcon, TrophyIcon, UsersIcon } from "./Icons.jsx";

const COUNTS = [10, 15, 25];

const friendlyError = (err) => {
  const msg = err?.message || "";
  if (msg.includes("relation") || msg.includes("does not exist")) {
    return "ยังไม่พบตารางใน Supabase — กรุณากด Run โค้ด SQL ใน SQL Editor ก่อนนะครับ";
  }
  if (msg.includes("permission denied")) {
    return "สิทธิ์การเข้าถึงตารางยังไม่เปิด — กรุณากด Run โค้ด SQL ที่มีคำสั่ง grant อีกครั้ง";
  }
  return msg || "เชื่อมต่อไม่สำเร็จ กรุณาลองอีกครั้ง";
};

export default function FriendsLobby({ initialCode = "", initialCount = 10, onBack, onStartGame, onOpenBoard }) {
  const [tab, setTab] = useState(initialCode ? "join" : "create");
  const [name, setName] = useState("");
  const [codeInput, setCodeInput] = useState(initialCode.toUpperCase());
  const [count, setCount] = useState(COUNTS.includes(initialCount) ? initialCount : 10);
  const [room, setRoom] = useState(null);
  const [isHost, setIsHost] = useState(false);
  const [localPlayerIds, setLocalPlayerIds] = useState([]);
  const [friendName, setFriendName] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!room?.code) return;
    return subscribeRoom(room.code, (nextRoom) => {
      setRoom(nextRoom);
      setCount(nextRoom.count);
      // ถ้าหัวห้องกดเริ่มแข่งแล้ว ให้เพื่อนที่รออยู่ในห้องนี้เริ่มเล่นพร้อมกันอัตโนมัติ!
      if (!isHost && nextRoom.status === "playing" && localPlayerIds.length > 0) {
        const queue = nextRoom.players.filter((p) => localPlayerIds.includes(p.id));
        if (queue.length > 0) onStartGame({ room: nextRoom, queue, asGuest: true });
      }
    });
  }, [room?.code, isHost, localPlayerIds]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return setError("กรอกชื่อของคุณก่อนนะครับ");
    setError("");
    setBusy(true);
    playClick();
    try {
      const { room: created, player } = await createRoom({ hostName: name, count });
      setRoom(created);
      setIsHost(true);
      setLocalPlayerIds([player.id]);
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    const cleanCode = codeInput.trim().toUpperCase();
    if (!name.trim()) return setError("กรอกชื่อของคุณก่อนนะครับ");
    if (cleanCode.length < 3) return setError("กรอกรหัสห้องให้ถูกต้อง (เช่น K7M4)");
    setError("");
    setBusy(true);
    playClick();
    try {
      const { room: joined, player } = await joinRoom({ code: cleanCode, name, count });
      setRoom(joined);
      setIsHost(false);
      setCount(joined.count || count);
      setLocalPlayerIds([player.id]);
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleAddFriend = async (e) => {
    e.preventDefault();
    const clean = friendName.trim();
    if (!clean || !room || busy) return;
    setBusy(true);
    setError("");
    playClick();
    try {
      const { room: updated, player } = await joinRoom({ code: room.code, name: clean, count: room.count });
      setRoom(updated);
      setLocalPlayerIds((ids) => [...ids, player.id]);
      setFriendName("");
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async (pid) => {
    if (!room || busy) return;
    playClick();
    try {
      const updated = await removePlayer(room.code, pid);
      if (updated) setRoom(updated);
      setLocalPlayerIds((ids) => ids.filter((id) => id !== pid));
    } catch (err) {
      setError(friendlyError(err));
    }
  };

  const handleChangeCount = async (n) => {
    playClick();
    setCount(n);
    if (room) {
      try {
        const updated = await updateRoomCount(room.code, n);
        if (updated) setRoom(updated);
      } catch (err) {
        setError(friendlyError(err));
      }
    }
  };

  const copyText = async (text, tag) => {
    playClick();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(tag);
    setTimeout(() => setCopied(""), 1800);
  };

  const handleStart = async () => {
    if (!room || busy) return;
    setBusy(true);
    setError("");
    playClick();
    try {
      const latest = (await fetchRoom(room.code)) || room;
      const queue = localPlayerIds.length
        ? latest.players.filter((p) => localPlayerIds.includes(p.id))
        : latest.players.slice(0, 1);
      if (!queue.length) {
        setError("ต้องมีผู้เล่นอย่างน้อย 1 คน");
        return;
      }
      await onStartGame({ room: latest, queue, asGuest: !isHost });
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  };

  const hasScores = room?.players?.some((p) => p.answered > 0 || p.finished);

  return (
    <section className="card lobby-card">
      <div className="lobby-top">
        <button type="button" className="back-btn" onClick={() => { playClick(); onBack(); }}>
          <ArrowLeftIcon />
          หน้าแรก
        </button>
        <span className="room-tag">
          <UsersIcon />
          ห้องจอยกับเพื่อน
        </span>
      </div>

      {isCloudEnabled && (
        <div className="online-badge" role="status">
          <span className="online-dot" aria-hidden="true" />
          ออนไลน์เรียลไทม์ • จอยข้ามมือถือได้จริง
        </div>
      )}

      {!room ? (
        <>
          <h1>เล่นแข่งกับเพื่อน</h1>
          <p className="note shuffle-note">
            <ShuffleIcon />
            สลับลำดับคำถามและตัวเลือก A/B/C แยกกันทุกคน
          </p>

          <div className="tab-switch" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "create"}
              className={tab === "create" ? "tab-btn active" : "tab-btn"}
              onClick={() => { playClick(); setTab("create"); setError(""); }}
            >
              สร้างห้องใหม่
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "join"}
              className={tab === "join" ? "tab-btn active" : "tab-btn"}
              onClick={() => { playClick(); setTab("join"); setError(""); }}
            >
              เข้าร่วมห้อง
            </button>
          </div>

          <form className="lobby-form" onSubmit={tab === "create" ? handleCreate : handleJoin}>
            <label className="field">
              <span>ชื่อของคุณ</span>
              <input
                type="text"
                maxLength={18}
                placeholder="เช่น มินท์, ก้อง, ต้น"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            {tab === "join" ? (
              <label className="field">
                <span>รหัสห้อง (4 ตัว)</span>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="เช่น K7M4"
                  className="code-input"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                />
              </label>
            ) : (
              <div className="field">
                <span>จำนวนคำถาม</span>
                <div className="count-pills">
                  {COUNTS.map((n) => (
                    <button
                      type="button"
                      key={n}
                      className={count === n ? "count-pill active" : "count-pill"}
                      onClick={() => handleChangeCount(n)}
                    >
                      {n} ข้อ
                    </button>
                  ))}
                </div>
              </div>
            )}

            {error && <p className="form-error" role="alert">{error}</p>}

            <button type="submit" disabled={busy} className="btn btn-yes solo full-btn">
              {busy ? "กำลังเชื่อมต่อ..." : tab === "create" ? "สร้างห้องเลย!" : "เข้าห้องเลย!"}
            </button>
          </form>
        </>
      ) : (
        <>
          <div className="room-code-box">
            <span className="code-label">รหัสห้อง (ส่งให้เพื่อนกรอกเข้าได้เลย)</span>
            <strong className="code-value">{room.code}</strong>
            <div className="code-actions">
              <button
                type="button"
                className="mini-btn"
                onClick={() => copyText(room.code, "code")}
              >
                <CopyIcon />
                {copied === "code" ? "คัดลอกรหัสแล้ว!" : "คัดลอกรหัส"}
              </button>
              <button
                type="button"
                className="mini-btn alt"
                onClick={() => copyText(buildInviteUrl(room.code, room.count), "link")}
              >
                <CopyIcon />
                {copied === "link" ? "คัดลอกลิงก์แล้ว!" : "คัดลอกลิงก์เชิญ"}
              </button>
            </div>
          </div>

          {isHost && (
            <div className="field compact-field">
              <span>จำนวนคำถาม</span>
              <div className="count-pills">
                {COUNTS.map((n) => (
                  <button
                    type="button"
                    key={n}
                    className={count === n ? "count-pill active" : "count-pill"}
                    onClick={() => handleChangeCount(n)}
                  >
                    {n} ข้อ
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="roster-box">
            <div className="roster-head">
              <b>ผู้เล่นในห้อง ({room.players.length})</b>
              {hasScores && (
                <button type="button" className="text-link-btn" onClick={() => onOpenBoard(room)}>
                  <TrophyIcon />
                  ดูสกอร์บอร์ด
                </button>
              )}
            </div>
            <ul className="roster-list">
              {room.players.map((p, idx) => (
                <motion.li
                  key={p.id}
                  className="roster-item"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <span className="roster-num">{idx + 1}</span>
                  <span className="roster-name">{p.name}</span>
                  {p.finished ? (
                    <span className="roster-badge done">{p.score}/{p.total}</span>
                  ) : localPlayerIds.includes(p.id) ? (
                    <span className="roster-badge">เครื่องนี้</span>
                  ) : (
                    <span className="roster-badge online">ออนไลน์</span>
                  )}
                  {room.players.length > 1 && localPlayerIds.includes(p.id) && (
                    <button
                      type="button"
                      className="remove-x"
                      onClick={() => handleRemove(p.id)}
                      aria-label={`ลบ ${p.name}`}
                    >
                      ×
                    </button>
                  )}
                </motion.li>
              ))}
            </ul>

            <form className="add-friend-row" onSubmit={handleAddFriend}>
              <input
                type="text"
                maxLength={18}
                placeholder="เพิ่มเพื่อนเล่นเครื่องเดียวกัน..."
                value={friendName}
                onChange={(e) => setFriendName(e.target.value)}
              />
              <button type="submit" disabled={busy} className="mini-btn add-btn">+ เพิ่ม</button>
            </form>
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}

          <button type="button" disabled={busy} className="btn btn-yes solo full-btn" onClick={handleStart}>
            {busy
              ? "กำลังเริ่มเกม..."
              : localPlayerIds.length > 1
                ? `เริ่มแข่ง ${localPlayerIds.length} คน (สลับข้ออัตโนมัติ)`
                : isHost
                  ? "เริ่มแข่งพร้อมกันเลย!"
                  : "เริ่มทำคำถาม (สลับข้ออัตโนมัติ)"}
          </button>

          <p className="sync-hint">
            {isHost
              ? "เมื่อกดเริ่มแข่ง เพื่อนทุกคนที่เปิดรอในห้องนี้จะเข้าหน้าคำถามพร้อมกันอัตโนมัติ"
              : "รอหัวห้องกดเริ่มแข่ง หรือกดเริ่มทำคำถามเองได้เลย สกอร์บอร์ดอัปเดตสดอัตโนมัติ!"}
          </p>
        </>
      )}
    </section>
  );
}
