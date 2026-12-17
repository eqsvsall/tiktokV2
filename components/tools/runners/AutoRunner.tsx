'use client';

import React, { useEffect, useState } from 'react';
import type { ToolDef } from '@/lib/tool-types';
import { kget } from '@/lib/tool-run';
import { arrOf, fdate } from '@/lib/tool-format';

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

interface GempaItem {
  wilayah?: string;
  tanggal?: string;
  jam?: string;
  magnitude?: string;
  kedalaman?: string;
  potensi?: string;
  shakemap?: string;
  coordinates?: string;
}

export default function AutoRunner({ tool }: { tool: ToolDef }) {
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [news, setNews] = useState<NewsItem[] | null>(null);
  const [quakes, setQuakes] = useState<GempaItem[] | null>(null);

  async function load() {
    setBusy(true);
    setError(null);
    try {
      const j = await kget(tool.p!);
      if (tool.autoRender === 'gempa') {
        const d = j.data ?? j;
        const list = Array.isArray(d) ? d : [d];
        setQuakes(list as GempaItem[]);
      } else {
        setNews(arrOf(j) as unknown as NewsItem[]);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memuat.');
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tool.id]);

  if (busy) return <div className="result-skeleton" />;

  if (error) {
    return (
      <div className="result-error">
        <span>{error}</span>
        <button type="button" className="btn btn-sm" onClick={load}>
          Coba lagi
        </button>
      </div>
    );
  }

  if (quakes) {
    return (
      <div className="quake-list">
        {quakes.length === 0 && <div className="result-empty">Tidak ada data gempa terbaru.</div>}
        {quakes.map((q, i) => (
          <div className="result-card" key={i}>
            <div className="result-head">
              <div>
                <b>{q.wilayah || 'Wilayah tidak diketahui'}</b>
                <p>
                  {q.tanggal} {q.jam}
                </p>
              </div>
            </div>
            <table className="result-info">
              <tbody>
                <tr>
                  <td>Magnitudo</td>
                  <td>{q.magnitude}</td>
                </tr>
                <tr>
                  <td>Kedalaman</td>
                  <td>{q.kedalaman}</td>
                </tr>
                {q.potensi && (
                  <tr>
                    <td>Potensi</td>
                    <td>{q.potensi}</td>
                  </tr>
                )}
                {q.coordinates && (
                  <tr>
                    <td>Koordinat</td>
                    <td>{q.coordinates}</td>
                  </tr>
                )}
              </tbody>
            </table>
            {q.shakemap && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="result-media" src={q.shakemap} alt="Peta guncangan" referrerPolicy="no-referrer" onError={(e) => (e.currentTarget.style.display = 'none')} />
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="news-list">
      {news && news.length === 0 && <div className="result-empty">Tidak ada berita.</div>}
      {news?.map((n, i) => (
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
  );
}
