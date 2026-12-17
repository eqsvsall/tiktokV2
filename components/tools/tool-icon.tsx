import React from 'react';

/**
 * One path-data table shared by every tool icon, keyed by the same short names used in
 * lib/tools-data.ts. These are plain geometric line-icon shapes (arrows, circles, a phone,
 * a disc) — generic UI iconography, not any brand's artwork.
 */
const PATHS: Record<string, string> = {
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.7a3.5 3.5 0 0 1 0 6.6"/><path d="M18 14.3c2.2.7 3.5 2.6 3.5 5.7"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
  'users-plus': '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M19 8v6"/><path d="M16 11h6"/>',
  'users-round': '<circle cx="12" cy="7.5" r="3"/><path d="M6.5 20c0-3.2 2.4-5.5 5.5-5.5s5.5 2.3 5.5 5.5"/><circle cx="5" cy="10" r="2.2"/><circle cx="19" cy="10" r="2.2"/>',
  'disc-album': '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  'message-square-text': '<path d="M4 4h16v12H9l-5 4V4z"/><path d="M8 9h8"/><path d="M8 12.5h5"/>',
  'message-square-quote': '<path d="M4 4h16v12H9l-5 4V4z"/><path d="M9 8.5h2v2.5H9z"/><path d="M13 8.5h2v2.5h-2z"/>',
  smartphone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  'message-circle': '<path d="M4 20l1.3-4.2A8.5 8.5 0 1 1 8.2 18.7z"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  'music-2': '<circle cx="8" cy="18" r="3"/><path d="M11 18V5l10-2v13"/><circle cx="18" cy="16" r="3"/>',
  'message-square': '<rect x="3.5" y="4" width="17" height="12" rx="3"/><path d="M8 16v4l4-4"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  'phone-call': '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  'qr-code': '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20.5 14v3.5H17M14 20.5h3"/>',
  video: '<rect x="2.5" y="5.5" width="13" height="13" rx="2.5"/><path d="m15.5 10.2 6-3.4v10.4l-6-3.4"/>',
  headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6.5" rx="1.5"/><rect x="16.5" y="14" width="4" height="6.5" rx="1.5"/>',
  'disc-3': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M5.5 12A6.5 6.5 0 0 1 12 5.5"/>',
  'audio-lines': '<path d="M3 10v4M7 6v12M11 3v18M15 8v8M19 5v14M22 10v4"/>',
  'hard-drive-download': '<rect x="3" y="14" width="18" height="6" rx="2"/><path d="M12 3v7"/><path d="m9 7.5 3 3 3-3"/><path d="M7 17h.01"/>',
  pin: '<path d="M9 4h6l-.8 5.5 3.3 3.5H6.5l3.3-3.5z"/><path d="M12 13v8"/>',
  'book-open': '<path d="M12 6.5C10.5 5 8 4.5 3.5 4.5v14c4.5 0 7 .5 8.5 2 1.5-1.5 4-2 8.5-2v-14C16 4.5 13.5 5 12 6.5z"/>',
  'moon-star': '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/><path d="M17.5 3v4M15.5 5h4"/>',
  bot: '<rect x="4" y="9" width="16" height="10" rx="3"/><path d="M12 8V4.5"/><circle cx="12" cy="3.5" r="1"/><circle cx="9" cy="14" r="1.2"/><circle cx="15" cy="14" r="1.2"/>',
  crosshair: '<circle cx="12" cy="12" r="8"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>',
  'gamepad-2': '<rect x="2.5" y="7" width="19" height="11" rx="4.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><path d="M15.5 12h.01M18 14h.01"/>',
  'at-sign': '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
  eraser: '<path d="m7 21-4.3-4.3a1.5 1.5 0 0 1 0-2.1L13.4 3.9a1.5 1.5 0 0 1 2.1 0l5.6 5.6a1.5 1.5 0 0 1 0 2.1L11 21"/><path d="M22 21H7"/>',
  'pen-tool': '<path d="m12 19 7-7 3 3-7 7z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18z"/><circle cx="11" cy="11" r="2"/>',
  'file-image': '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><circle cx="9.5" cy="12.5" r="1.3"/><path d="m7 18 3.5-3 2.5 2 2-1.5 2 2.5"/>',
  terminal: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="m7 9.5 3 2.5-3 2.5"/><path d="M12.5 15h4.5"/>',
  'scan-text': '<path d="M3 7.5V5a2 2 0 0 1 2-2h2.5M16.5 3H19a2 2 0 0 1 2 2v2.5M21 16.5V19a2 2 0 0 1-2 2h-2.5M7.5 21H5a2 2 0 0 1-2-2v-2.5"/><path d="M7.5 9h9M7.5 12h9"/>',
  'live-photo': '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.5"/><path d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5"/><path d="M2.5 12A9.5 9.5 0 0 0 12 21.5"/>',
  'sliders-horizontal': '<path d="M3 7h10M17 7h4M3 17h4M11 17h10"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  sparkles: '<path d="M10 3.5 12 9l5.5 2-5.5 2-2 5.5L8 13l-5.5-2L8 9z"/>',
  send: '<path d="M21 3 10 14"/><path d="M21 3l-6.5 18-4-7-7-4z"/>',
  'cloud-upload': '<path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.5 4 4 0 0 1 17.5 18"/><path d="M12 21v-8"/><path d="m9 15.5 3-3 3 3"/>',
  tv: '<rect x="3" y="6.5" width="18" height="13" rx="2.5"/><path d="m8 2.5 4 4 4-4"/>',
  shuffle: '<path d="M3 7h3.5c4 0 5 10 9 10H21"/><path d="M3 17h3.5c1.6 0 2.7-1.6 3.6-3.5"/><path d="M14 10.5c.9-1.9 2-3.5 3.6-3.5H21"/>',
  activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  newspaper: '<path d="M4 5h13v14a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 19z"/><path d="M17 9h3v10a1.5 1.5 0 0 1-3 0"/><path d="M7.5 8.5h6M7.5 12h6M7.5 15.5h4"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/>',
  flame: '<path d="M12 21c-4 0-6.5-2.7-6.5-6.2 0-3.6 2.8-5.6 4-8.8 1.8 1.4 2.5 3.2 2.5 5 1-.6 1.7-1.7 2-3 1.6 1.6 2.5 4 2.5 6.6 0 3.6-2.5 6.4-4.5 6.4z"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4.5 4.5 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>',
  'volume-2': '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 4 4 3-3 4.5 4"/>',
  library: '<path d="M4 4.5v15"/><path d="M9 4.5v15"/><path d="m13.5 5.5 4.2-1 3 14.5-4.2 1z"/>',
  sticker: '<path d="M21 12.5V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h6.5z"/><path d="M12.5 21v-4.5a4 4 0 0 1 4-4H21"/>',
  megaphone: '<path d="m3 11 15-6v14L3 13z"/><path d="M3 11v2"/><path d="M7 14.5 8.5 20h3L10 15.8"/>',
};

const FALLBACK = PATHS.sparkles;

export function ToolIcon({ name, ...rest }: { name: string } & React.SVGProps<SVGSVGElement>) {
  const d = PATHS[name] || FALLBACK;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={20}
      height={20}
      dangerouslySetInnerHTML={{ __html: d }}
      {...rest}
    />
  );
}
