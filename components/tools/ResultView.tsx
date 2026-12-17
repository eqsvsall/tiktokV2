'use client';

import React, { useState } from 'react';
import type { ToolResult, DlItem } from '@/lib/tool-types';
import { downloadFile } from '@/lib/tool-engine';
import { cfmt, nfmt } from '@/lib/tool-format';

function DlRow({ x }: { x: DlItem }) {
  const [busy, setBusy] = useState(false);
  const go = async () => {
    if (x.direct) return;
    setBusy(true);
    await downloadFile(x.u, x.n || 'file');
    setBusy(false);
  };
  return (
    <div className="dl-row">
      <div className="dl-row-main">
        <b>{x.l}</b>
        {x.t === 'audio' && <audio controls preload="none" src={x.u} />}
        {x.t === 'video' && <video controls playsInline preload="metadata" src={x.u} />}
      </div>
      {x.t === 'link' ? (
        <a className="btn btn-sm" href={x.u} target="_blank" rel="noopener noreferrer">
          Buka
        </a>
      ) : x.direct ? (
        <a className="btn btn-sm" href={x.u} target="_blank" rel="noopener noreferrer" download={x.n}>
          Unduh
        </a>
      ) : (
        <button type="button" className="btn btn-sm" onClick={go} disabled={busy}>
          {busy ? 'Menyiapkan...' : 'Unduh'}
        </button>
      )}
    </div>
  );
}

export default function ResultView({ result }: { result: ToolResult }) {
  const info = (result.info || []).filter((x) => x[1] != null && x[1] !== '' && x[1] !== false);
  const dl = (result.dl || []).filter((x) => x.u);
  const gallery = dl.filter((x) => x.t === 'image');
  const rows = dl.filter((x) => x.t !== 'image');
  const stats = (result.stats || []).filter((x) => x[1] != null && x[1] !== '');
  const tags = (result.tags || []).filter(Boolean) as string[];
  const empty = !dl.length && !info.length && !result.text && !stats.length && !(result.games?.length) && !(result.inventory?.length);

  return (
    <div className="result-card">
      {(result.title || result.thumb) && (
        <div className="result-head">
          {result.thumb && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={result.thumb} alt="" referrerPolicy="no-referrer" onError={(e) => (e.currentTarget.style.display = 'none')} />
          )}
          <div>
            <b>{result.title}</b>
            {tags.map((t) => (
              <span className="result-tag" key={t}>
                {t}
              </span>
            ))}
            {result.sub && <p>{result.sub}</p>}
          </div>
        </div>
      )}

      {stats.length > 0 && (
        <div className="result-stats">
          {stats.map(([k, v]) => (
            <div className="result-stat" key={k} title={nfmt(v) || ''}>
              <b>{cfmt(v)}</b>
              <span>{k}</span>
            </div>
          ))}
        </div>
      )}

      {result.text && <div className="result-text">{result.text}</div>}

      {info.length > 0 && (
        <table className="result-info">
          <tbody>
            {info.map(([k, v], i) => (
              <tr key={i} className={k === '#' ? 'result-info-section' : ''}>
                {k === '#' ? (
                  <td colSpan={2}>{String(v)}</td>
                ) : (
                  <>
                    <td>{k}</td>
                    <td>{String(v)}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {result.desc && (
        <details className="result-desc" open={result.descOpen}>
          <summary>{result.descLabel || 'Tentang'}</summary>
          <p>{result.desc}</p>
        </details>
      )}

      {result.games && result.games.length > 0 && (
        <>
          <div className="result-section-label">Game ({result.games.length})</div>
          {result.games.map((g, i) => (
            <a className="dl-row" key={i} href={g.placeId ? `https://www.roblox.com/games/${g.placeId}` : undefined} target="_blank" rel="noopener noreferrer">
              <div className="dl-row-main">
                <b>{g.name}</b>
                <span className="result-sub-line">
                  {nfmt(g.visits) || 0} kunjungan{g.updated ? ` · update ${g.updated}` : ''}
                </span>
              </div>
            </a>
          ))}
        </>
      )}

      {result.inventory && result.inventory.length > 0 && (
        <>
          <div className="result-section-label">Limited ({result.inventory.length})</div>
          <div className="result-inv-grid">
            {result.inventory.map((x, i) => (
              <a className="result-inv-card" key={i} href={x.assetId ? `https://www.roblox.com/catalog/${x.assetId}` : undefined} target="_blank" rel="noopener noreferrer">
                <b>{x.name}</b>
                <span>R$ {nfmt(x.price) || 0}</span>
                <span className="result-sub-line">Stok {x.stock || '-'}</span>
              </a>
            ))}
          </div>
        </>
      )}

      {gallery.length > 0 && (
        <div className="result-gallery">
          {gallery.map((x, i) => (
            <div className="result-gallery-item" key={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" referrerPolicy="no-referrer" src={x.u} alt="" />
              <DlRow x={x} />
            </div>
          ))}
        </div>
      )}

      {rows.map((x, i) => (
        <DlRow x={x} key={i} />
      ))}

      {result.ayat && result.ayat.length > 0 && (
        <>
          <div className="result-section-label">Ayat ({result.ayat.length})</div>
          <div className="ayat-list">
            {result.ayat.map((a) => {
              const firstAudio = a.audio ? Object.values(a.audio)[0] : undefined;
              return (
                <div className="ayat-row" key={a.nomorAyat}>
                  <span className="ayat-no">{a.nomorAyat}</span>
                  <div className="ayat-body">
                    <div className="ayat-arab" dir="rtl" lang="ar">
                      {a.teksArab}
                    </div>
                    {a.teksLatin && <p className="ayat-latin">{a.teksLatin.trim()}</p>}
                    {a.teksIndonesia && <b className="ayat-id">{a.teksIndonesia}</b>}
                    {firstAudio && <audio controls preload="none" src={firstAudio} />}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {empty && <div className="result-empty">Tidak ada hasil.</div>}
    </div>
  );
}
