// วาดการ์ดสรุปคะแนนเป็นรูป PNG 1080×1080 สำหรับกดแชร์ลงสตอรี่ IG / WhatsApp
const ROUND_RECT = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

const PALETTES = {
  sun: { bg: "#ffcf33", dot: "rgba(28,36,86,0.12)", card: "#ffffff", ink: "#1c2456", accent: "#ff6b7a", teal: "#19a7a0", soft: "#fff3c4" },
  dark: { bg: "#10142c", dot: "rgba(125,227,220,0.14)", card: "#1a2147", ink: "#f8fafc", accent: "#ff6b8b", teal: "#2dd4bf", soft: "#27305e" },
  pastel: { bg: "#ffc8dd", dot: "rgba(63,40,94,0.1)", card: "#ffffff", ink: "#3f285e", accent: "#ff8fab", teal: "#68c3d4", soft: "#f8edff" },
};

export async function downloadScoreCard({
  brand = "เครื่องสแกนความฉลาด",
  playerName = "Player",
  score = 0,
  total = 20,
  rankLabel = "",
  bestCombo = 0,
  level = 1,
  theme = "sun",
  subtitle = "",
}) {
  const pal = PALETTES[theme] || PALETTES.sun;
  const size = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  // พื้นหลัง + จุดลายการ์ตูน
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = pal.dot;
  for (let y = 26; y < size; y += 44) {
    for (let x = 26; x < size; x += 44) {
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // การ์ดหลักพร้อมเงาการ์ตูนหนา
  const cx = 100, cy = 110, cw = 880, ch = 860;
  ROUND_RECT(ctx, cx, cy + 20, cw, ch, 60);
  ctx.fillStyle = theme === "dark" ? "#050714" : pal.ink;
  ctx.fill();

  ROUND_RECT(ctx, cx, cy, cw, ch, 60);
  ctx.fillStyle = pal.card;
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = theme === "dark" ? "#7de3dc" : pal.ink;
  ctx.stroke();

  // ป้ายชื่อแบรนด์ด้านบน
  ROUND_RECT(ctx, 290, 175, 500, 68, 34);
  ctx.fillStyle = pal.soft;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = theme === "dark" ? "#7de3dc" : pal.ink;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = pal.ink;
  ctx.font = '700 32px "Mitr", sans-serif';
  ctx.fillText(brand, size / 2, 221);

  // ชื่อผู้เล่น
  ctx.fillStyle = pal.ink;
  ctx.font = '700 44px "Mitr", sans-serif';
  ctx.fillText(playerName, size / 2, 330);

  // วงกลมคะแนนใหญ่ตรงกลาง
  ctx.beginPath();
  ctx.arc(size / 2, 510, 145, 0, Math.PI * 2);
  ctx.fillStyle = pal.accent;
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = theme === "dark" ? "#f8fafc" : pal.ink;
  ctx.stroke();

  ctx.fillStyle = theme === "dark" ? "#10142c" : pal.ink;
  ctx.font = '700 112px "Mitr", sans-serif';
  ctx.fillText(`${score}`, size / 2, 535);
  ctx.font = '600 40px "Mitr", sans-serif';
  ctx.fillText(`/ ${total}`, size / 2, 595);

  // ป้ายระดับ
  if (rankLabel) {
    ROUND_RECT(ctx, 190, 695, 700, 74, 37);
    ctx.fillStyle = pal.teal;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = theme === "dark" ? "#f8fafc" : pal.ink;
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = '700 30px "Mitr", sans-serif';
    ctx.fillText(rankLabel, size / 2, 744);
  }

  // สถิติด้านล่าง
  ctx.fillStyle = pal.ink;
  ctx.font = '600 30px "Mali", sans-serif';
  ctx.fillText(`LV.${level}   •   COMBO x${Math.max(1, bestCombo)}`, size / 2, 835);

  if (subtitle) {
    ctx.globalAlpha = 0.72;
    ctx.font = '500 24px "Mali", sans-serif';
    ctx.fillText(subtitle, size / 2, 895);
    ctx.globalAlpha = 1;
  }

  // ดาวน์โหลดหรือแชร์
  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) return resolve(false);
      const file = new File([blob], `brain-scan-${score}-${total}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: brand });
          return resolve(true);
        } catch {
          // fallback to download if user canceled
        }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      resolve(true);
    }, "image/png");
  });
}
