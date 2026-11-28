// ============================================================
// Icons – small inline SVG icon set (no icon library needed).
// Path icons carry an extra class so CSS can animate their parts.
// All icons are decorative (aria-hidden); pair them with text.
// ============================================================

import type { FutureType } from '../../types';

export type IconName =
  | 'rocket' | 'bolt' | 'moon' | 'spiral' | 'target' | 'sun' | 'mail' | 'trash'
  | 'eye' | 'arrow-right' | 'arrow-left' | 'plus' | 'clock' | 'sparkles' | 'lock'
  | 'chart' | 'check' | 'edit' | 'x' | 'home' | 'flip' | 'bookmark' | 'compass'
  | 'download' | 'printer';

const PATHS: Record<IconName, React.ReactNode> = {
  rocket: (
    <>
      <path className="i-flame" d="M10 18.5c0 1.6.8 2.7 2 3.5 1.2-.8 2-1.9 2-3.5" />
      <path d="M12 2.5c3 2 5 5.6 5 9.5l-2 4.5H9L7 12c0-3.9 2-7.5 5-9.5z" />
      <circle cx="12" cy="10" r="1.7" />
      <path d="M7.2 12.5 4.5 15.5l3.3.8M16.8 12.5l2.7 3-3.3.8" />
    </>
  ),
  bolt: <path className="i-bolt" d="M13.5 2 4.5 13.5h6.5L10 22l9.5-12H13l.5-8z" />,
  moon: (
    <>
      <path className="i-moon" d="M20 14.6A8.2 8.2 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6z" />
      <path className="i-star" d="M17 3.5v3M15.5 5h3" />
    </>
  ),
  spiral: (
    <path
      className="i-spiral"
      d="M12 12a1.4 1.4 0 0 1 1.4 1.4 2.8 2.8 0 0 1-2.8 2.8 4.2 4.2 0 0 1-4.2-4.2A5.6 5.6 0 0 1 12 6.4a7 7 0 0 1 7 7 8.4 8.4 0 0 1-8.4 8.4"
    />
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle className="i-ring" cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path className="i-rays" d="M12 2v2.2M12 19.8V22M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2 12h2.2M19.8 12H22M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path className="i-flap" d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  trash: <path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5.5M14 11v5.5" />,
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  'arrow-right': <path className="i-arrow" d="M5 12h14m-6-6 6 6-6 6" />,
  'arrow-left': <path className="i-arrow" d="M19 12H5m6-6-6 6 6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path className="i-hand" d="M12 7v5l3.2 2" />
    </>
  ),
  sparkles: (
    <>
      <path className="i-sparkle" d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18.3l-1.8-5.7-5.7-1.8L10.2 9z" />
      <path className="i-sparkle i-sparkle--2" d="M19 16v4M17 18h4" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path className="i-shackle" d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </>
  ),
  chart: <path className="i-chart" d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" />,
  check: <path className="i-check" d="m5 12.5 4.5 4.5L19 7.5" />,
  edit: <path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  home: <path d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5" />,
  flip: <path className="i-flip" d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5" />,
  bookmark: <path d="M6.5 3.5h11v17l-5.5-4-5.5 4z" />,
  download: <path className="i-arrow-down" d="M12 4v11m-5-5 5 5 5-5M5 20h14" />,
  printer: (
    <>
      <path d="M7 9V3.5h10V9" />
      <rect x="3.5" y="9" width="17" height="8" rx="2" />
      <path d="M7 14h10v6.5H7z" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path className="i-needle" d="m15.5 8.5-2 5-5 2 2-5z" />
    </>
  ),
};

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

/** Render an inline SVG icon that inherits the current text colour */
export function Icon({ name, size = 20, className = '' }: IconProps) {
  return (
    <svg
      className={`icon icon--${name} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}

const PATH_ICON: Record<FutureType, IconName> = {
  success: 'rocket',
  failure: 'bolt',
  regret: 'moon',
  unexpected: 'spiral',
};

/** Icon for one of the four future paths */
export function PathIcon({ type, size = 22 }: { type: FutureType; size?: number }) {
  return <Icon name={PATH_ICON[type]} size={size} className="path-icon" />;
}
