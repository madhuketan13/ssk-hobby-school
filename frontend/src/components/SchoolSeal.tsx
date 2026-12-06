export default function SchoolSeal({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" className="school-seal">
      <path d="M3 60V32a29 29 0 0 1 58 0v28Z" fill="var(--nude)" />
      <g fill="none" stroke="var(--ink)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 56V32a25 25 0 1 1 50 0v24Z" strokeWidth="1.5" />
        <path d="M11 45V32a21 21 0 0 1 21-21m-17 30v-9a17 17 0 0 1 17-17" strokeWidth="1.4" />
        <path d="m31 41-9 5-7-2m19-3 6 6-4 5h7" strokeWidth="3.3" />
        <path d="m31 29-8 3-5-5m17 1 8-5 3-8" strokeWidth="3" />
      </g>
      <g fill="var(--ink)">
        <circle cx="32.5" cy="21.5" r="3.7" /><circle cx="28.4" cy="20" r="1.8" />
        <path d="M29 27q3-2 7 0l-2 7q3 4 9 6-7 7-20 1 5-4 7-8Z" />
      </g>
      <path d="m28 39 3-3m1 5 1-4m3 4-1-3" stroke="var(--nude)" strokeLinecap="round" />
    </svg>
  );
}
