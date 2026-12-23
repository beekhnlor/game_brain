// ระบบเสียงเอฟเฟกต์ (Web Audio API) + เสียงคนพูดด่า (Web Speech API ภาษาไทย)
const KEY = "brain-scan-muted";
const RATE_KEY = "brain-scan-voice-rate";
let ctx = null;
let master = null;
let speechTimer = null;
let activeUtterance = null; // เก็บ reference กัน Garbage Collector ตัดเสียงกลางประโยค
let voiceRate = (() => {
  try {
    const saved = Number(localStorage.getItem(RATE_KEY));
    if (saved >= 0.7 && saved <= 1.6) return saved;
  } catch {
    // ignore
  }
  return 1.15;
})();
let muted = (() => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
})();

const getAudio = () => {
  if (muted || typeof window === "undefined") return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.knee.value = 18;
    comp.ratio.value = 4;
    master = ctx.createGain();
    master.gain.value = 0.85;
    master.connect(comp);
    comp.connect(ctx.destination);
  }
  return { ctx, master };
};

const runWithAudio = (fn) => {
  const audio = getAudio();
  if (!audio) return;
  if (audio.ctx.state === "suspended") {
    audio.ctx.resume().then(() => fn(audio)).catch(() => {});
  } else {
    fn(audio);
  }
};

const tone = (freq, duration, type = "triangle", volume = 0.3, delay = 0, endFreq = null) => {
  runWithAudio(({ ctx: c, master: out }) => {
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  });
};

// ===== เสียงคนพูด (SpeechSynthesis) =====
const hasSpeech = () => typeof window !== "undefined" && "speechSynthesis" in window;

const pickVoice = (lang = "th") => {
  if (!hasSpeech()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  if (lang === "en") {
    const en = voices.filter((v) => v.lang?.toLowerCase().startsWith("en"));
    return (
      en.find((v) => /natural|neural|online/i.test(v.name) && /en-us/i.test(v.lang)) ||
      en.find((v) => /natural|neural|online/i.test(v.name)) ||
      en.find((v) => v.lang?.toLowerCase().startsWith("en-us")) ||
      en[0] ||
      null
    );
  }
  if (lang === "lo") {
    const lo = voices.filter((v) => v.lang?.toLowerCase().startsWith("lo"));
    if (lo.length) return lo[0];
    // ถ้าเครื่องไม่มีเสียงอ่านภาษาลาว ให้ใช้เสียงไทยใกล้เคียงสุดแทน
  }
  const thai = voices.filter((v) => v.lang?.toLowerCase().startsWith("th"));
  if (!thai.length) return null;
  return (
    thai.find((v) => /natural|neural|online/i.test(v.name) && /niwat/i.test(v.name)) ||
    thai.find((v) => /natural|neural|online/i.test(v.name)) ||
    thai.find((v) => v.lang.toLowerCase() === "th-th") ||
    thai[0]
  );
};

if (hasSpeech()) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener?.("voiceschanged", () => {
    window.speechSynthesis.getVoices();
  });
}

// ล้างอักขระพิเศษที่ชอบทำให้เสียงไทยสะดุด แต่คงจังหวะวรรคตามธรรมชาติ
const cleanForSpeech = (text) =>
  String(text)
    .replace(/[()[\]"]/g, " ")
    .replace(/[!?.…]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const stopSpeech = () => {
  clearTimeout(speechTimer);
  speechTimer = null;
  if (activeUtterance) {
    activeUtterance.onend = null;
    activeUtterance.onerror = null;
    activeUtterance = null;
  }
  if (hasSpeech()) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
  }
};

export const getVoiceRate = () => voiceRate;

export const setVoiceRate = (val) => {
  const next = Math.min(1.6, Math.max(0.7, Number(val) || 1.15));
  voiceRate = next;
  try {
    localStorage.setItem(RATE_KEY, String(next));
  } catch {
    // ignore
  }
  return next;
};

export const speakRoast = (text, { delay = 380, rate = voiceRate, pitch = 1.0, lang = "th", onEnd } = {}) => {
  if (muted || !text || !hasSpeech()) {
    onEnd?.();
    return;
  }

  const wasActive = window.speechSynthesis.speaking || window.speechSynthesis.pending;
  stopSpeech();
  // เว้นจังหวะหลัง cancel() หรือหลังเสียง buzzer จบ เพื่อให้ audio buffer ของเบราว์เซอร์นิ่ง ไม่ขาดตอน
  const safeDelay = wasActive ? Math.max(delay, 220) : delay;
  const spoken = cleanForSpeech(text);
  if (!spoken) {
    onEnd?.();
    return;
  }

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    activeUtterance = null;
    onEnd?.();
  };

  speechTimer = setTimeout(() => {
    if (muted) return finish();
    try {
      const u = new SpeechSynthesisUtterance(spoken);
      const voice = pickVoice(lang);
      u.lang = voice?.lang || (lang === "en" ? "en-US" : lang === "lo" ? "lo-LA" : "th-TH");
      if (voice) u.voice = voice;
      // rate 0.96 + pitch 1.0 ทำให้เสียงไทย Neural อ่านชัดทุกพยางค์ ไม่รีบ ไม่กลืนคำ
      // ไม่เรียก speechSynthesis.resume() วนซ้ำ เพราะบน Edge จะทำให้เสียงกระตุก/ขาดช่วง
      u.rate = rate;
      u.pitch = pitch;
      u.volume = 1;
      u.onend = finish;
      u.onerror = (e) => {
        if (e?.error === "canceled" || e?.error === "interrupted") return;
        finish();
      };
      activeUtterance = u;
      window.speechSynthesis.speak(u);
    } catch {
      finish();
    }
  }, safeDelay);
};

export const isMuted = () => muted;

export const setMuted = (val) => {
  muted = Boolean(val);
  if (muted) stopSpeech();
  try {
    localStorage.setItem(KEY, muted ? "1" : "0");
  } catch {
    // ignore storage errors
  }
  return muted;
};

export const playClick = () => tone(560, 0.075, "triangle", 0.24, 0, 740);

export const playTestChime = () => {
  tone(587.33, 0.12, "triangle", 0.34, 0);
  tone(880, 0.24, "triangle", 0.38, 0.09);
};

export const playCorrect = () => {
  tone(523.25, 0.12, "triangle", 0.36, 0);
  tone(659.25, 0.12, "triangle", 0.36, 0.09);
  tone(783.99, 0.28, "triangle", 0.42, 0.18);
};

export const playWrong = () => {
  tone(220, 0.15, "sawtooth", 0.2, 0, 165);
  tone(155, 0.22, "sawtooth", 0.2, 0.1, 105);
};

export const playTick = (urgent = false) => {
  tone(urgent ? 1040 : 840, 0.065, "triangle", urgent ? 0.3 : 0.22, 0, urgent ? 880 : 680);
};

export const playDodge = () => {
  tone(320, 0.13, "sine", 0.28, 0, 720);
};

export const playFanfare = () => {
  tone(523.25, 0.13, "triangle", 0.32, 0);
  tone(659.25, 0.13, "triangle", 0.32, 0.1);
  tone(783.99, 0.13, "triangle", 0.34, 0.2);
  tone(1046.5, 0.38, "triangle", 0.4, 0.3);
};
