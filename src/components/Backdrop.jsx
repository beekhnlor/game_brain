// ลวดลายพื้นหลังแบบการ์ตูนนีโอบรูทัลลิสต์ให้หน้าจอคอมดูมีมิติ
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <svg className="deco deco-1" viewBox="0 0 64 64">
        <path d="M32 4l7.5 18.5L58 30l-18.5 7.5L32 56l-7.5-18.5L6 30l18.5-7.5z" fill="#fff" stroke="#1c2456" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <svg className="deco deco-2" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="20" fill="#ff6b7a" stroke="#1c2456" strokeWidth="4.5" />
        <circle cx="25" cy="25" r="5" fill="#fff" opacity="0.7" />
      </svg>
      <svg className="deco deco-3" viewBox="0 0 64 64">
        <rect x="14" y="14" width="36" height="36" rx="10" fill="#19a7a0" stroke="#1c2456" strokeWidth="4.5" transform="rotate(14 32 32)" />
      </svg>
      <svg className="deco deco-4" viewBox="0 0 64 64">
        <path d="M16 32h32M32 16v32" stroke="#1c2456" strokeWidth="9" strokeLinecap="round" />
      </svg>
      <svg className="deco deco-5" viewBox="0 0 64 64">
        <path d="M32 8l24 44H8z" fill="#8fe3c0" stroke="#1c2456" strokeWidth="4.5" strokeLinejoin="round" />
      </svg>
      <svg className="deco deco-6" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="16" fill="#fff" stroke="#1c2456" strokeWidth="4.5" />
        <text x="32" y="40" textAnchor="middle" fontSize="24" fontWeight="700" fill="#1c2456">?</text>
      </svg>
    </div>
  );
}
