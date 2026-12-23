// ชุดไอคอน SVG สไตล์การ์ตูนลายเส้นหนาเข้าชุดกับระบบออกแบบทั้งเว็บ
export function StopwatchIcon() {
  return (
    <svg className="ui-icon" viewBox="0 0 24 24" aria-hidden="true">
      <line x1="9" y1="2.5" x2="15" y2="2.5" />
      <line x1="12" y1="2.5" x2="12" y2="5.5" />
      <circle cx="12" cy="13.5" r="8" fill="#fff" />
      <path d="M12 9.5v4l2.8 1.8" fill="none" />
    </svg>
  );
}

export function SoundIcon({ muted }) {
  return (
    <svg className="ui-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9.5h4l5-4.5v14l-5-4.5H4z" fill={muted ? "#cbd5e1" : "#ffcf33"} />
      {muted ? (
        <path d="M16.5 9.5l5 5m0-5l-5 5" fill="none" stroke="#c81e3a" />
      ) : (
        <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" />
      )}
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg className="ui-icon badge-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" strokeWidth="3.2" />
    </svg>
  );
}

export function CrossIcon() {
  return (
    <svg className="ui-icon badge-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 6.5l11 11m0-11l-11 11" fill="none" strokeWidth="3.2" />
    </svg>
  );
}

export function DizzyFaceIcon() {
  return (
    <svg className="modal-face" viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="40" fill="#ffcf33" stroke="#1c2456" strokeWidth="5" />
      <path d="M27 34l12 12m0-12L27 46M57 34l12 12m0-12L57 46" stroke="#1c2456" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 66q9-9 18 0t18 0" fill="none" stroke="#1c2456" strokeWidth="5" strokeLinecap="round" />
      <path d="M74 20q8 10 8 15a8 8 0 0 1-16 0c0-5 8-15 8-15z" fill="#7de3dc" stroke="#1c2456" strokeWidth="4" />
    </svg>
  );
}

export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 36 36" aria-hidden="true">
      <rect x="2" y="2" width="32" height="32" rx="10" fill="#ff6b7a" stroke="#1c2456" strokeWidth="3" />
      <path d="M11 23c-3-4 0-10 4-9 1-4 7-4 8-1 3-2 7 1 6 5 2 2 1 6-2 6H11z" fill="#fff" stroke="#1c2456" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="15" cy="18" r="1.4" fill="#1c2456" />
      <circle cx="21" cy="18" r="1.4" fill="#1c2456" />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg className="ui-icon room-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8.5" r="4" fill="#ffcf33" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0z" fill="#8fe3c0" />
    </svg>
  );
}

export function UsersIcon() {
  return (
    <svg className="ui-icon room-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9" cy="8.5" r="3.4" fill="#ffcf33" />
      <path d="M2.5 19.5a6.5 6.5 0 0 1 13 0z" fill="#ff6b7a" />
      <circle cx="16.2" cy="9.5" r="2.8" fill="#ffd0ad" />
      <path d="M14.5 19.5a5 5 0 0 1 7 0z" fill="#19a7a0" />
    </svg>
  );
}

export function TrophyIcon() {
  return (
    <svg className="ui-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" fill="#ffcf33" />
      <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" fill="none" />
      <path d="M12 14v4m-4 2h8" fill="none" />
    </svg>
  );
}

export function ShuffleIcon() {
  return (
    <svg className="ui-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 7h4l10 10h4M3 17h4l4-4M14 9l3-2h4" fill="none" />
      <path d="M18 4l3 3-3 3M18 14l3 3-3 3" fill="none" />
    </svg>
  );
}

export function ArrowLeftIcon() {
  return (
    <svg className="ui-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 12H5m6-6l-6 6 6 6" fill="none" />
    </svg>
  );
}

export function CopyIcon() {
  return (
    <svg className="ui-icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2.5" fill="#fff" />
      <path d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" fill="none" />
    </svg>
  );
}

export function SettingsIcon() {
  return (
    <svg className="ui-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.8l1.6 2.1 2.6-.3.8 2.5 2.4 1-.6 2.6 1.5 2.1-1.5 2.1.6 2.6-2.4 1-.8 2.5-2.6-.3L12 21.2l-1.6-2.1-2.6.3-.8-2.5-2.4-1 .6-2.6L3.7 12l1.5-2.1-.6-2.6 2.4-1 .8-2.5 2.6.3z"
        fill="#fff"
      />
      <circle cx="12" cy="12" r="3.2" fill="#ffcf33" />
    </svg>
  );
}
