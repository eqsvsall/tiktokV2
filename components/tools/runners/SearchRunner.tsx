'use client';

import React, { useState } from 'react';
import type { ToolDef } from '@/lib/tool-types';
import { kget } from '@/lib/tool-run';
import { arrOf, fdate } from '@/lib/tool-format';
import { downloadFile } from '@/lib/tool-engine';

interface NewsItem {
  title: string;
  link?: string;
  url?: string;
  image?: string;
  thumbnail?: string;
  date?: string;
  tanggal?: string;
  category?: string;
}

interface SfxItem {
  title?: string;
  name?: string;
  url?: string;
  audio?: string;
  duration?: string;
}

export default function SearchRunner({ tool }: { tool: ToolDef }) {
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newsItems, setNewsItems] = useState<NewsItem[] | null>(null);
  const [sfxItems, setSfxItems] = useState<SfxItem[] | null>(null);

  async function search() {
    const term = q.trim();
    if (!term) return;
    setBusy(true);
    setError(null);
    setNewsItems(null);
    setSfxItems(null);
    try {
      const j = await kget(`${tool.p}?${tool.searchKey}=${encodeURIComponent(term)}`);
      const list = arrOf(j) as unknown as (NewsItem & SfxItem)[];
      if (tool.searchRender === 'sfx') setSfxItems(list);
      else setNewsItems(list);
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

      {newsItems && (
        <div className="news-list">
          {newsItems.length === 0 && <div className="result-empty">Tidak ada hasil.</div>}
          {newsItems.map((n, i) => (
            <a className="news-card" key={i} href={n.link || n.url} target="_blank" rel="noopener noreferrer">
              {(n.image || n.thumbnail) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={n.image || n.thumbnail} alt="" loading="lazy" referrerPolicy="no-referrer" onError={(e) => (e.currentTarget.style.display = 'none')} />
              )}
              <div>
                <b>{n.title}</b>
                <span>{fdate(n.date || n.tanggal) || n.category || ''}</span>
              </div>
            </a>
          ))}
        </div>
      )}

      {sfxItems && (
        <div className="sfx-list">
          {sfxItems.length === 0 && <div className="result-empty">Tidak ada hasil.</div>}
          {sfxItems.map((s, i) => {
            const url = s.url || s.audio || '';
            const name = s.title || s.name || `sound-${i + 1}`;
            return (
              <div className="dl-row" key={i}>
                <div className="dl-row-main">
                  <b>{name}</b>
                  {url && <audio controls preload="none" src={url} />}
                </div>
                {url && (
                  <button type="button" className="btn btn-sm" onClick={() => downloadFile(url, `${name}.mp3`)}>
                    Unduh
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
