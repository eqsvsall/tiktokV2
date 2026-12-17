'use client';

/**
 * Networking core, ported from the original app. Every tool calls the public NexaDev API
 * directly from the browser — this is a client only, there is no server of ours in between.
 * `smart()` keeps a chain of public CORS proxies as a fallback for whichever requests the
 * API itself doesn't send CORS headers for, exactly like the original.
 */

export const API_BASE = 'https://api.nexadev.my.id';
export const UPLOAD_URL = 'https://clooud.my.id/uploder/';
const TIMEOUT = 120_000;

const PROXIES: ((u: string) => string)[] = [
  (u) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
  (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  (u) => `https://api.codetabs.com/v1/proxy/?quest=${encodeURIComponent(u)}`,
  (u) => `https://thingproxy.freeboard.io/fetch/${u}`,
  (u) => `https://cors.eu.org/${u}`,
];

const noCors = new Set<string>();

export class NetError extends Error {
  net = true;
  timeout = false;
}

/** Tries a direct request first, then each proxy in turn, until one succeeds or time runs out. */
export async function smart(url: string, opt: RequestInit = {}, timeout = TIMEOUT, strict = false): Promise<Response> {
  const host = new URL(url).origin;
  const order: { u: string; direct?: boolean }[] = [];
  if (!noCors.has(host)) order.push({ u: url, direct: true });
  PROXIES.forEach((p) => order.push({ u: p(url) }));

  const end = Date.now() + timeout;
  let bad: Response | null = null;
  let timedOut = false;

  for (const step of order) {
    const left = end - Date.now();
    if (left <= 0) {
      timedOut = true;
      break;
    }
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), left);
    try {
      const r = await fetch(step.u, { ...opt, signal: ac.signal });
      clearTimeout(t);
      if (r.ok) return r;
      if (!strict && (step.direct || [400, 401, 404, 422].includes(r.status))) return r;
      bad = bad || r;
    } catch (e) {
      clearTimeout(t);
      if (e instanceof DOMException && e.name === 'AbortError') {
        timedOut = true;
        break;
      }
      if (step.direct) noCors.add(host);
    }
  }
  if (bad && !strict) return bad;
  const err = new NetError(timedOut ? 'Waktu habis (2 menit). Coba lagi.' : 'Gagal terhubung ke server (CORS/jaringan). Coba lagi.');
  err.timeout = timedOut;
  throw err;
}

/** GET + parse JSON, raising a normalized error message on any failure. */
export async function kget(path: string, timeout?: number): Promise<Record<string, unknown>> {
  const r = await smart(API_BASE + path, {}, timeout || TIMEOUT);
  let text = '';
  let j: Record<string, unknown>;
  try {
    text = await r.text();
    j = JSON.parse(text);
  } catch {
    throw new Error(`Bukan JSON (HTTP ${r.status})${text ? `: ${text.slice(0, 160)}` : ''}`);
  }
  if (!r.ok || j.success === false || j.status === false) {
    const e = j.message || j.error || j.msg;
    throw new Error(typeof e === 'string' && e ? e : `Gagal (HTTP ${r.status})`);
  }
  return j;
}

export interface UploadedFile {
  url: string;
  name?: string;
  mime?: string;
  sizeHuman?: string;
  extension?: string;
  permanent?: boolean;
  expiresIn?: string;
  expiresAt?: string;
  remainingSeconds?: number;
  infoUrl?: string;
}

export async function uploadInfo(file: File): Promise<UploadedFile> {
  if (file.size > 100 * 1024 * 1024) throw new Error('Melebihi 100 MB');
  const fd = new FormData();
  fd.append('files[]', file);
  let r: Response;
  try {
    r = await smart(UPLOAD_URL, { method: 'POST', body: fd });
  } catch (e) {
    if (e instanceof NetError && !e.timeout) throw new Error('Upload diblokir CORS: aktifkan header CORS di server uploader');
    throw e;
  }
  let j: { success?: boolean; files?: UploadedFile[]; error?: string; message?: string };
  try {
    j = await r.json();
  } catch {
    throw new Error('Respons uploader tidak valid');
  }
  const fo = j?.files?.[0];
  if (!j?.success || !fo?.url) throw new Error(j?.error || j?.message || 'Upload gagal');
  return fo;
}

export async function upload(file: File): Promise<string> {
  return (await uploadInfo(file)).url;
}

const EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'video/mp4': 'mp4',
  'audio/mpeg': 'mp3',
  'audio/ogg': 'ogg',
  'audio/mp4': 'm4a',
};

export function extOf(mime: string | undefined): string {
  return EXT[(mime || '').split(';')[0]] || '';
}

export function saveBlob(b: Blob, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(b);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 8000);
}

/** Downloads a result file as a blob so it saves with the right name; opens a new tab if that fails. */
export async function downloadFile(url: string, name: string): Promise<'saved' | 'opened'> {
  try {
    const r = await smart(url, {}, TIMEOUT, true);
    const b = await r.blob();
    const n = name || 'file';
    saveBlob(b, /\.\w{2,5}$/.test(n) ? n : `${n}.${extOf(b.type) || 'bin'}`);
    return 'saved';
  } catch {
    window.open(url, '_blank');
    return 'opened';
  }
}
