import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { playClick } from "../sound.js";
import { getText } from "../i18n.js";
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

const COUNTS = [10, 15, 20];

const friendlyError = (err, t) => {
  const msg = String(err?.message || "");
  if (msg.includes("relation") || msg.includes("does not exist")) {
    return "ยังไม่พบตารางใน Supabase — กรุณากด Run โค้ด SQL ใน SQL Editor ก่อนนะครับ";
  }
  if (msg.includes("permission denied")) {
    return "สิทธิ์การเข้าถึงตารางยังไม่เปิด — กรุณากด Run โค้ด SQL ที่มีคำสั่ง grant อีกครั้ง";
  }
  if (/failed to fetch|network|timeout/i.test(msg)) {
    return t?.networkRetryMsg || "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ชั่วคราว ลองอีกครั้งนะครับ";
  }
  return msg || "Connection failed. Please try again.";
};

export default function FriendsLobby({ initialCode = "", initialCount = 10, onBack, onStartGame, onOpenBoard, t: tProp }) {
  const t = tProp || getText("th");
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
      if (!isHost && nextRoom.status === "playing" && localPlayerIds.length > 0) {
        const queue = nextRoom.players.filter((p) => localPlayerIds.includes(p.id));
        if (queue.length > 0) onStartGame({ room: nextRoom, queue, asGuest: true });
      }
    });
  }, [room?.code, isHost, localPlayerIds]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return setError(t.errNeedName);
    setError("");
    setBusy(true);
    playClick();
    try {
      const { room: created, player } = await createRoom({ hostName: name, count });
      setRoom(created);
      setIsHost(true);
      setLocalPlayerIds([player.id]);
    } catch (err) {
      setError(friendlyError(err, t));
    } finally {
      setBusy(false);
    }
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    const cleanCode = codeInput.trim().toUpperCase();
    if (!name.trim()) return setError(t.errNeedName);
    if (cleanCode.length < 3) return setError(t.errNeedCode);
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
      setError(friendlyError(err, t));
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
      setError(friendlyError(err, t));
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
      setError(friendlyError(err, t));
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
        setError(friendlyError(err, t));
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
      if (!queue.length) return;
      await onStartGame({ room: latest, queue, asGuest: !isHost });
    } catch (err) {
      setError(friendlyError(err, t));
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
          {t.home}
        </button>
        <span className="room-tag">
          <UsersIcon />
          {t.friendsTag}
        </span>
      </div>

      {isCloudEnabled && (
        <div className="online-badge" role="status">
          <span className="online-dot" aria-hidden="true" />
          {t.onlineBadge}
        </div>
      )}

      {!room ? (
        <>
          <h1>{t.friendsHeading}</h1>
          <p className="note shuffle-note">
            <ShuffleIcon />
            {t.shuffleNote}
          </p>

          <div className="tab-switch" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "create"}
              className={tab === "create" ? "tab-btn active" : "tab-btn"}
              onClick={() => { playClick(); setTab("create"); setError(""); }}
            >
              {t.tabCreate}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "join"}
              className={tab === "join" ? "tab-btn active" : "tab-btn"}
              onClick={() => { playClick(); setTab("join"); setError(""); }}
            >
              {t.tabJoin}
            </button>
          </div>

          <form className="lobby-form" onSubmit={tab === "create" ? handleCreate : handleJoin}>
            <label className="field">
              <span>{t.yourName}</span>
              <input
                type="text"
                maxLength={18}
                placeholder={t.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            {tab === "join" ? (
              <label className="field">
                <span>{t.roomCodeLabel}</span>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="K7M4"
                  className="code-input"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                />
              </label>
            ) : (
              <div className="field">
                <span>{t.questionCount}</span>
                <div className="count-pills">
                  {COUNTS.map((n) => (
                    <button
                      type="button"
                      key={n}
                      className={count === n ? "count-pill active" : "count-pill"}
                      onClick={() => handleChangeCount(n)}
                    >
                      {n} {t.countUnit}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {error && <p className="form-error" role="alert">{error}</p>}

            <button type="submit" disabled={busy} className="btn btn-yes solo full-btn">
              {busy ? t.connecting : tab === "create" ? t.createBtn : t.joinBtn}
            </button>
          </form>
        </>
      ) : (
        <>
          <div className="room-code-box">
            <span className="code-label">{t.codeBoxLabel}</span>
            <strong className="code-value">{room.code}</strong>
            <div className="code-actions">
              <button type="button" className="mini-btn" onClick={() => copyText(room.code, "code")}>
                <CopyIcon />
                {copied === "code" ? t.copiedCode : t.copyCode}
              </button>
              <button type="button" className="mini-btn alt" onClick={() => copyText(buildInviteUrl(room.code, room.count), "link")}>
                <CopyIcon />
                {copied === "link" ? t.copiedLink : t.copyLink}
              </button>
            </div>
          </div>

          {isHost && (
            <div className="field compact-field">
              <span>{t.questionCount}</span>
              <div className="count-pills">
                {COUNTS.map((n) => (
                  <button
                    type="button"
                    key={n}
                    className={count === n ? "count-pill active" : "count-pill"}
                    onClick={() => handleChangeCount(n)}
                  >
                    {n} {t.countUnit}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="roster-box">
            <div className="roster-head">
              <b>{t.playersCount} ({room.players.length})</b>
              {hasScores && (
                <button type="button" className="text-link-btn" onClick={() => onOpenBoard(room)}>
                  <TrophyIcon />
                  {t.viewBoard}
                </button>
              )}
            </div>
            <ul className="roster-list">
              {room.players.map((p, idx) => (
                <motion.li key={p.id} className="roster-item" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  <span className="roster-num">{idx + 1}</span>
                  <span className="roster-name">{p.name}</span>
                  {p.finished ? (
                    <span className="roster-badge done">{p.score}/{p.total}</span>
                  ) : localPlayerIds.includes(p.id) ? (
                    <span className="roster-badge">{t.thisDevice}</span>
                  ) : (
                    <span className="roster-badge online">{t.online}</span>
                  )}
                  {room.players.length > 1 && localPlayerIds.includes(p.id) && (
                    <button type="button" className="remove-x" onClick={() => handleRemove(p.id)} aria-label={`Remove ${p.name}`}>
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
                placeholder={t.addFriendPlaceholder}
                value={friendName}
                onChange={(e) => setFriendName(e.target.value)}
              />
              <button type="submit" disabled={busy} className="mini-btn add-btn">{t.addBtn}</button>
            </form>
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}

          <button type="button" disabled={busy} className="btn btn-yes solo full-btn" onClick={handleStart}>
            {busy
              ? t.starting
              : localPlayerIds.length > 1
                ? t.startFriendsLocal(localPlayerIds.length)
                : isHost
                  ? t.startFriendsHost
                  : t.startFriendsGuest}
          </button>

          <p className="sync-hint">{isHost ? t.hostHint : t.guestHint}</p>
        </>
      )}
    </section>
  );
}
