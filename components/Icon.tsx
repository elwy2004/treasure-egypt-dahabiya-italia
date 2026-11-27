const PATHS: Record<string, React.ReactNode> = {
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  map: (
    <>
      <path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Z" />
      <path d="M9 4v14M15 6v14" />
    </>
  ),
  boat: (
    <>
      <path d="M3 16h18l-2.5 4h-13L3 16Z" />
      <path d="M12 3v13M12 4c3 2 5.5 5.5 6 10h-6M12 6c-2 2-3.5 5-4 8h4" />
    </>
  ),
  sail: (
    <>
      <path d="M4 18c2.5 1.5 5 1.5 8 0s5.5-1.5 8 0" />
      <path d="M12 3v12M12 3c-3 4-5 8-6 12h6" />
    </>
  ),
  hotel: (
    <>
      <path d="M4 20V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v15M15 10h4a1 1 0 0 1 1 1v9M2.5 20h19" />
      <path d="M7.5 8h1M10.5 8h1M7.5 12h1M10.5 12h1M8.5 20v-4h2v4" />
    </>
  ),
  plane: <path d="M10.5 13.5 3 11l1.5-1.5 7.5 1L16.5 6c1-1 2.5-1.5 3-1s0 2-1 3l-4.5 4.5 1 7.5L13.5 21 11 13.5" />,
  car: (
    <>
      <path d="M4 16v-4l2-5h12l2 5v4H4Z" />
      <path d="M4 12h16M7 16v2M17 16v2" />
      <circle cx="7.5" cy="13.8" r=".6" />
      <circle cx="16.5" cy="13.8" r=".6" />
    </>
  ),
  carriage: (
    <>
      <circle cx="7" cy="17" r="3" />
      <circle cx="17" cy="17" r="3" />
      <path d="M4 10h13l2-4M7 10v4M17 10v4M4 10c0 2 1 3 3 4" />
    </>
  ),
  meal: (
    <>
      <path d="M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M9 3v6" />
      <path d="M17 21V3c-2 1-3 4-3 8h3" />
    </>
  ),
  moon: <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  pyramid: (
    <>
      <path d="M12 4 2.5 19h19L12 4Z" />
      <path d="M12 4l2.5 15" />
    </>
  ),
  tag: (
    <>
      <path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.1 6.1a1.5 1.5 0 0 1-2.1 0l-8.8-7.8Z" />
      <circle cx="8" cy="8" r="1.5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  x: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.5v.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.5 5.7 3.5 9s-1 6.3-3.5 9c-2.5-2.7-3.5-5.7-3.5-9S9.5 5.7 12 3Z" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  arrowDown: <path d="M12 4v16M6 14l6 6 6-6" />,
  arrowUp: <path d="M12 20V4M6 10l6-6 6 6" />,
  child: (
    <>
      <circle cx="12" cy="5.5" r="2.5" />
      <path d="M12 9v6M8 11l4-1 4 1M10 21l2-6 2 6" />
    </>
  ),
};

export default function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
