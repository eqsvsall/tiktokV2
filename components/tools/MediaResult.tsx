'use client';

import React, { useMemo, useState } from 'react';
import type { RunOutcome } from '@/lib/tool-run';
import { saveBlob, extOf } from '@/lib/tool-engine';
import { fext } from '@/lib/tool-format';

/**
 * Shows the direct image/video result of an 'img' or 'media' tool: either a blob we already
 * fetched (so we can offer a real "Unduh" button) or a bare URL (the server limits direct
 * downloads for that endpoint, so the original tab just opens it — same here).
 */
export default function MediaResult({ toolId, outcome, checkerboard }: { toolId: string; outcome: RunOutcome; checkerboard?: boolean }) {
  const isVideo = !!(outcome.vsrc || outcome.vblob);
  const blob = outcome.blob || outcome.vblob;
  const src = outcome.src || outcome.vsrc;
  const objectUrl = useMemo(() => (blob ? URL.createObjectURL(blob) : null), [blob]);
  const url = objectUrl || src || '';
  const [bg, setBg] = useState<'chk' | 'bw' | 'bb'>('chk');
  const [failed, setFailed] = useState(false);

  const fileName = `${toolId}-${Date.now()}.${blob ? extOf(blob.type) || (isVideo ? 'mp4' : 'png') : fext(url, isVideo ? 'mp4' : 'gif')}`;

  if (failed) {
    return <div className="result-empty">Gagal memuat {isVideo ? 'video' : 'gambar'} dari server.</div>;
  }

  return (
    <div className="result-card">
      {checkerboard && !isVideo && (
        <div className="bg-switch">
          <button type="button" className={bg === 'chk' ? 'on' : ''} onClick={() => setBg('chk')}>
            Transparan
          </button>
          <button type="button" className={bg === 'bw' ? 'on' : ''} onClick={() => setBg('bw')}>
            Putih
          </button>
          <button type="button" className={bg === 'bb' ? 'on' : ''} onClick={() => setBg('bb')}>
            Hitam
          </button>
        </div>
      )}
      {isVideo ? (
        <video className="result-media" src={url} controls playsInline loop preload="metadata" onError={() => setFailed(true)} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className={`result-media ${checkerboard ? `bg-${bg}` : ''}`}
          src={url}
          referrerPolicy="no-referrer"
          alt=""
          onError={() => setFailed(true)}
        />
      )}
      <div className="hero-cta" style={{ marginTop: 14 }}>
        {blob ? (
          <button type="button" className="btn btn-primary" onClick={() => saveBlob(blob, fileName)}>
            Unduh
          </button>
        ) : (
          <a className="btn btn-primary" href={url} target="_blank" rel="noopener noreferrer">
            Buka &amp; simpan {isVideo ? 'video' : 'gambar'}
          </a>
        )}
        <a className="btn btn-ghost" href={url} target="_blank" rel="noopener noreferrer">
          Tab baru
        </a>
      </div>
      {!blob && <p className="section-sub" style={{ margin: '10px 0 0' }}>Server membatasi unduhan langsung. Tahan lama {isVideo ? 'video' : 'gambar'} untuk menyimpan.</p>}
    </div>
  );
}
