/** Small formatting helpers, ported 1:1 from the original app's logic. */

export function okUrl(u: unknown): string {
  const s = String(u || '').trim();
  return /^https?:\/\//i.test(s) ? s : '';
}

/** Pulls a plain URL out of either a bare string or an `{ url }` / `{ imageUrl }` object. */
export function urlOf(x: unknown): string | null {
  if (!x) return null;
  if (typeof x === 'string') return x;
  const o = x as Record<string, unknown>;
  const u = o.url ?? o.imageUrl;
  return typeof u === 'string' ? u : null;
}

export function nfmt(n: unknown): string | null {
  if (n == null || n === '') return null;
  const num = Number(n);
  return Number.isNaN(num) ? String(n) : num.toLocaleString('id-ID');
}

export function cfmt(n: unknown): string {
  if (n == null || n === '') return '-';
  const num = Number(n);
  if (Number.isNaN(num)) return String(n);
  try {
    return new Intl.NumberFormat('id-ID', { notation: 'compact', maximumFractionDigits: 1 }).format(num);
  } catch {
    return nfmt(n) ?? '-';
  }
}

export function fdate(s: unknown): string | null {
  if (!s || typeof s !== 'string') return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? s : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function ageOf(s: unknown): string | null {
  if (!s || typeof s !== 'string') return null;
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return null;
  const n = new Date();
  let y = n.getFullYear() - d.getFullYear();
  let m = n.getMonth() - d.getMonth();
  if (n.getDate() < d.getDate()) m--;
  if (m < 0) {
    y--;
    m += 12;
  }
  return (y ? `${y} tahun ` : '') + (m ? `${m} bulan` : '') || '< 1 bulan';
}

export function userNorm(s: unknown): string {
  return String(s || '')
    .trim()
    .replace(/^https?:\/\/(www\.)?[^/]+\//i, '')
    .replace(/^@/, '')
    .split(/[/?#\s]/)[0];
}

/** Strips tracking params from a SoundCloud link before it's sent to the API. */
export function scNorm(s: string): string {
  try {
    const u = new URL(s);
    [...u.searchParams.keys()].forEach((k) => {
      if (k === 'in' || k === 'si' || k.startsWith('utm_')) u.searchParams.delete(k);
    });
    return u.href;
  } catch {
    return s;
  }
}

export function fext(u: string, fallback: string): string {
  const m = String(u).split('?')[0].match(/\.(\w{3,4})$/);
  return m ? m[1] : fallback;
}

export function stripHtml(h: unknown): string {
  return String(h ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function today(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

export function hm(sep: string): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getHours())}${sep}${pad(d.getMinutes())}`;
}

/** First array found in a response, trying the common shapes the API uses. */
export function arrOf(j: unknown): Record<string, unknown>[] {
  if (Array.isArray(j)) return j;
  if (j && typeof j === 'object') {
    const o = j as Record<string, unknown>;
    if (Array.isArray(o.data)) return o.data as Record<string, unknown>[];
    if (Array.isArray(o.result)) return o.result as Record<string, unknown>[];
    if (Array.isArray(o.articles)) return o.articles as Record<string, unknown>[];
    const d = o.data as Record<string, unknown> | undefined;
    if (d && Array.isArray(d.data)) return d.data as Record<string, unknown>[];
  }
  return [];
}
