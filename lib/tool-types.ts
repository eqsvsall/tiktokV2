export type FieldType = 'text' | 'link' | 'image' | 'video' | 'select';

export interface FieldDef {
  k: string;
  /** a second query param that gets the same value (mirrors the original's `al`) */
  al?: string;
  l: string;
  ph?: string;
  t?: FieldType;
  /** default value, or a function computed at render time (for "today"/"now" fields) */
  d?: string | (() => string);
  opt?: boolean;
  /** numeric keyboard on mobile */
  numeric?: boolean;
  /** accept attribute for file upload (defaults by type) */
  accept?: string;
  /** field value must be produced by uploading a file first (read-only text input) */
  uploadOnly?: boolean;
  /** options for a select field */
  options?: string[];
  /** normalize the raw value before sending (e.g. clean a SoundCloud link) */
  norm?: (v: string) => string;
}

export type ResultKind = 'form' | 'rnd' | 'srch' | 'xauto' | 'lahelu' | 'anime' | 'sholat' | 'uploader' | 'soon';

export interface ToolDef {
  id: string;
  c: string;
  n: string;
  /** icon key, matched in components/tools/tool-icons.tsx */
  icon: string;
  /** API path, relative to the base URL */
  p?: string;
  kind: ResultKind;
  /** for 'form': 'img' direct-image, 'media' direct image/video, 'json' parsed result */
  formKind?: 'img' | 'media' | 'json';
  /** for formKind 'media': which tag the result plays in */
  out?: 'video' | 'img';
  parse?: (j: unknown) => ToolResult;
  f: FieldDef[];
  /** extra static query params always sent (mirrors the original's `x`) */
  extra?: Record<string, string>;
  /** background switcher for transparent-result tools (remove background) */
  checkerboard?: boolean;
  /** show a "share to WhatsApp" button under the result */
  share?: boolean;
  /** for 'srch': query param name and which renderer to use */
  searchKey?: string;
  searchRender?: 'detik' | 'sfx';
  /** for 'xauto': which renderer to use */
  autoRender?: 'detik' | 'ff' | 'gempa';
  placeholder?: string;
  hint?: string;
}

export interface DlItem {
  t: 'audio' | 'video' | 'image' | 'file' | 'link';
  l: string;
  u: string;
  n?: string;
  /** link opens directly for download rather than being fetched as a blob */
  direct?: boolean;
}

export interface ToolResult {
  title?: string;
  sub?: string;
  thumb?: string;
  tags?: (string | false | null | undefined)[];
  stats?: [string, number | string | null | undefined][];
  info?: [string, string | number | null | undefined][];
  desc?: string;
  descLabel?: string;
  descOpen?: boolean;
  text?: string;
  dl?: DlItem[];
  /** Quran: full ayat list for the reader below the result card */
  ayat?: QuranAyat[];
  qari?: { id: string; n: string }[];
  /** Roblox: games and limited-items lists, rendered as their own sections */
  games?: { name: string; visits?: number; updated?: string; placeId?: string }[];
  inventory?: { name: string; price?: number; stock?: string; assetId?: string }[];
}

export interface QuranAyat {
  nomorAyat: number;
  teksArab: string;
  teksLatin?: string;
  teksIndonesia?: string;
  audio?: Record<string, string>;
  tafsir?: string;
}
