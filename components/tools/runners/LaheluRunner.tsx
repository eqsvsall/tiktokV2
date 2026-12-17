'use client';

import React, { useState } from 'react';
import type { ToolDef } from '@/lib/tool-types';
import { kget } from '@/lib/tool-run';
import { arrOf } from '@/lib/tool-format';
import { downloadFile } from '@/lib/tool-engine';

export default function LaheluRunner({ tool }: { tool: ToolDef }) {
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<{ url: string; title?: string }[] | null>(null);

  async function search() {
    const term = q.trim();
    if (!term) return;
    setBusy(true);
    setError(null);
    setItems(null);
    try {
      const j = await kget(`${tool.p}?q=${encodeURIComponent(term)}`);
      const list = arrOf(j).map((x) => ({ url: String(x.url || x.image || x.img || ''), title: typeof x.title === 'string' ? x.title : undefined })).filter((x) => x.url);
      setItems(list);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal mencari.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <form
        className="search-box"
        onSubmit={(e) => {
          e.preventDefault();
          search();
        }}
      >
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tool.placeholder} autoComplete="off" />
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? 'Mencari...' : 'Cari'}
        </button>
      </form>

      {error && (
        <div className="result-error">
          <span>{error}</span>
          <button type="button" className="btn btn-sm" onClick={search}>
            Coba lagi
          </button>
        </div>
      )}

      {items && (
        <div className="meme-grid">
          {items.length === 0 && <div className="result-empty">Tidak ketemu, coba kata kunci lain.</div>}
          {items.map((it, i) => (
            <div className="result-gallery-item" key={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" src={it.url} alt={it.title || ''} referrerPolicy="no-referrer" onError={(e) => (e.currentTarget.closest('.result-gallery-item') as HTMLElement)?.remove()} />
              <button type="button" className="btn btn-sm" onClick={() => downloadFile(it.url, `lahelu-${i + 1}.jpg`)}>
                Unduh
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
