export function GhostMark({ size = 24, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3C8.1 3 5 6.1 5 10v9.2c0 .8.9 1.2 1.5.7l1.6-1.4 1.7 1.5c.5.4 1.1.4 1.6 0L12 19l.6.6c.5.4 1.1.4 1.6 0l1.7-1.5 1.6 1.4c.6.5 1.5.1 1.5-.7V10c0-3.9-3.1-7-7-7Z"
        fill="currentColor"
        fillOpacity=".14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="10.5" r="1.1" fill="currentColor" />
      <circle cx="14.5" cy="10.5" r="1.1" fill="currentColor" />
    </svg>
  );
}
