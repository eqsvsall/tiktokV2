import React from 'react';

type P = React.SVGProps<SVGSVGElement>;
const base = (p: P) => ({
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.1,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...p,
});

export const VideoIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="2.5" y="5.5" width="13" height="13" rx="2.5" />
    <path d="m15.5 10.2 6-3.4v10.4l-6-3.4" />
  </svg>
);
export const UsersIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
    <path d="M16.5 5a3.2 3.2 0 0 1 0 6.3M21 20c0-2.6-1.8-4.6-4-5.3" />
  </svg>
);
export const CrosshairIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
  </svg>
);
export const BookIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 5c2.5-1.3 5-1.3 8 0 3-1.3 5.5-1.3 8 0v13c-2.5-1.3-5-1.3-8 0-3-1.3-5.5-1.3-8 0Z" />
    <path d="M12 5v13" />
  </svg>
);
export const BotIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="9" width="16" height="10" rx="3" />
    <path d="M12 5v4M9 13v1M15 13v1" />
    <circle cx="12" cy="4" r="1.4" />
  </svg>
);
export const SmileIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 14c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2M9 9.5h.01M15 9.5h.01" />
  </svg>
);
export const EraserIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m16 4 4 4-9.5 9.5H6l-2-2Z" />
    <path d="M8.5 20h11" />
  </svg>
);
export const QrIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="3" width="7" height="7" rx="1.2" />
    <rect x="14" y="3" width="7" height="7" rx="1.2" />
    <rect x="3" y="14" width="7" height="7" rx="1.2" />
    <path d="M14 14h3v3h-3zM19 19h2M14 19.5h.01M19 14h2" />
  </svg>
);
export const ArrowIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
