'use client';

import type { ToolDef, ToolResult } from './tool-types';
import { smart, kget as _kget, API_BASE, NetError } from './tool-engine';
import { stripHtml, urlOf, okUrl } from './tool-format';

export interface RunOutcome {
  /** direct image URL (used when the request itself failed, so the <img> tag tries loading it) */
  src?: string;
  /** direct video URL, same idea */
  vsrc?: string;
  /** an image blob already fetched successfully */
  blob?: Blob;
  /** a video blob already fetched successfully */
  vblob?: Blob;
  /** the original request URL, kept for sharing/opening in a new tab */
  url?: string;
  /** a parsed, structured result (kind: 'json') */
  m?: ToolResult;
}

/**
 * Builds the request from the form values and this tool's definition, then handles the
 * response the way its `formKind` says to: 'img' and 'media' tools get back a picture or clip
 * straight from the endpoint (no JSON), 'json' tools get parsed through `tool.parse`.
 */
export async function runFormTool(tool: ToolDef, values: Record<string, string>): Promise<RunOutcome> {
  const qs = new URLSearchParams();
  Object.entries(tool.extra || {}).forEach(([k, v]) => qs.set(k, v));
  tool.f.forEach((f) => {
    if (values[f.k]) {
      qs.set(f.k, values[f.k]);
      if (f.al) qs.set(f.al, values[f.k]);
    }
  });
  const url = `${API_BASE}${tool.p}?${qs}`;

  let r: Response;
  try {
    r = await smart(url);
  } catch (e) {
    if (e instanceof NetError && tool.formKind === 'img') return { src: url };
    if (e instanceof NetError && tool.formKind === 'media') return tool.out === 'video' ? { vsrc: url } : { src: url };
    throw e;
  }

  const ct = r.headers.get('content-type') || '';

  if (tool.formKind === 'media') return handleMedia(tool, r, ct, url);

  if (tool.formKind === 'img') {
    if (r.ok && ct.startsWith('image/')) return { blob: await r.blob() };
    let msg = '';
    try {
      const j = await r.json();
      msg = j.message || j.error || '';
    } catch {
      /* non-JSON error body */
    }
    throw new Error((typeof msg === 'string' && msg) || `Gagal membuat gambar (HTTP ${r.status})`);
  }

  let j: Record<string, unknown>;
  try {
    j = await r.json();
  } catch {
    throw new Error(`Respons bukan JSON (HTTP ${r.status})`);
  }
  if (!r.ok || j.status === false || j.ok === false) {
    const e = j.message || j.error || j.msg;
    throw new Error((typeof e === 'string' && e) || `Gagal (HTTP ${r.status})`);
  }
  if (!tool.parse) throw new Error('Tool ini belum punya parser.');
  return { m: tool.parse(j) };
}

async function sniff(b: Blob): Promise<string> {
  try {
    const bytes = new Uint8Array(await b.slice(0, 16).arrayBuffer());
    const s = String.fromCharCode(...bytes);
    if (s.startsWith('GIF8')) return 'image/gif';
    if (s.startsWith('RIFF') && s.slice(8, 12) === 'WEBP') return 'image/webp';
    if (bytes[0] === 0x89 && s.slice(1, 4) === 'PNG') return 'image/png';
    if (bytes[0] === 0xff && bytes[1] === 0xd8) return 'image/jpeg';
    if (s.slice(4, 8) === 'ftyp') return /ftyp(heic|heix|mif1|avif)/.test(s) ? `image/${s.includes('avif') ? 'avif' : 'heic'}` : 'video/mp4';
    if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) return 'video/webm';
  } catch {
    /* ignore, fall through to the caller's own content-type guess */
  }
  return '';
}

function mediaUrlOf(j: Record<string, unknown>): string | null {
  const keys = ['download_url', 'download', 'video_url', 'video', 'image_url', 'image', 'gif', 'webp', 'mp4', 'output', 'result_url', 'url', 'file', 'result'];
  for (const k of keys) {
    const v = j[k];
    if (v == null) continue;
    const u = typeof v === 'string' ? v : urlOf(v);
    if (u) return okUrl(u) || u;
  }
  return null;
}

async function handleMedia(tool: ToolDef, r: Response, ct: string, url: string): Promise<RunOutcome> {
  const b = await r.blob();
  let mt = ct.split(';')[0].trim().toLowerCase();
  if (!/^(image|video)\//.test(mt)) mt = (await sniff(b)) || mt;
  const typed = () => (b.type === mt ? b : new Blob([b], { type: mt }));

  if (r.ok && /^video\//.test(mt)) return { vblob: typed(), url };
  if (r.ok && /^image\//.test(mt)) return { blob: typed(), url };

  let text = '';
  let j: Record<string, unknown> | null = null;
  try {
    text = await b.text();
    j = JSON.parse(text);
  } catch {
    /* not JSON either; fall through to the generic error below */
  }
  if (j && typeof j === 'object') {
    if (!r.ok || j.success === false || j.status === false || j.ok === false) {
      const e = j.message || j.error || j.msg;
      throw new Error((typeof e === 'string' && e) || `Gagal memproses (HTTP ${r.status})`);
    }
    const u = mediaUrlOf(j);
    if (u) {
      const isVideo = /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(u) || (tool.out === 'video' && !/\.(gif|webp|png|jpe?g|avif)(\?|#|$)/i.test(u));
      return isVideo ? { vsrc: u } : { src: u };
    }
    return { m: { title: 'Hasil', sub: typeof j.message === 'string' ? j.message : '' } };
  }
  throw new Error(r.ok ? `Format hasil tidak dikenali (${mt || 'tanpa content-type'})` : `Gagal memproses (HTTP ${r.status})${text ? `: ${stripHtml(text).slice(0, 160)}` : ''}`);
}

export { _kget as kget };
