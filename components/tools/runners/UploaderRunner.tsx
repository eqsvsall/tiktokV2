'use client';

import React, { useRef, useState } from 'react';
import { uploadInfo, type UploadedFile } from '@/lib/tool-engine';

interface Done {
  file: UploadedFile;
  kind: 'image' | 'video' | 'audio' | 'file';
}

export default function UploaderRunner() {
  const [items, setItems] = useState<Done[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  async function handleFiles(files: FileList | File[]) {
    setBusy(true);
    setError(null);
    for (const file of Array.from(files)) {
      if (file.size > 100 * 1024 * 1024) {
        setError(`${file.name}: melebihi 100 MB`);
        continue;
      }
      try {
        const f = await uploadInfo(file);
        const kind = file.type.startsWith('video/') ? 'video' : file.type.startsWith('audio/') ? 'audio' : file.type.startsWith('image/') ? 'image' : 'file';
        setItems((prev) => [{ file: f, kind }, ...prev]);
      } catch (e) {
        setError(e instanceof Error ? e.message : `Gagal mengunggah ${file.name}`);
      }
    }
    setBusy(false);
  }

  const copy = async (u: string) => {
    try {
      await navigator.clipboard.writeText(u);
    } catch {
      /* clipboard unavailable, link still shown on the card */
    }
  };

  return (
    <div>
      <p className="section-sub" style={{ margin: '0 0 16px' }}>
        Mendukung gambar (JPG, PNG, WEBP), video (MP4, WEBM, MOV) dan audio (MP3, WAV, OGG, M4A, FLAC). Maksimal 100 MB per berkas.
      </p>
      <label
        className={`drop-zone ${dragOver ? 'drop-zone-over' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
        }}
      >
        <strong>Seret &amp; lepas berkas di sini, atau pilih file</strong>
        <input
          ref={inputRef}
          type="file"
          multiple
          hidden
          accept="image/*,video/*,audio/*"
          onChange={(e) => {
            if (e.target.files?.length) handleFiles(e.target.files);
            e.target.value = '';
          }}
        />
      </label>

      {busy && <div className="result-skeleton" />}
      {error && <div className="result-error">{error}</div>}

      {items.map((it, i) => (
        <div className="result-card" key={i}>
          <b>{it.file.name}</b>
          {it.kind === 'image' && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="upload-preview" src={it.file.url} alt="" loading="lazy" referrerPolicy="no-referrer" />
          )}
          {it.kind === 'video' && <video className="upload-preview" src={it.file.url} controls playsInline preload="metadata" />}
          {it.kind === 'audio' && <audio src={it.file.url} controls preload="none" style={{ width: '100%', marginTop: 8 }} />}
          <p className="result-sub-line">
            {[it.file.sizeHuman, it.file.extension?.toUpperCase(), it.file.permanent ? 'Permanen' : it.file.expiresIn && `disimpan ${it.file.expiresIn}`].filter(Boolean).join(' · ')}
          </p>
          <div className="hero-cta" style={{ marginTop: 8 }}>
            <button type="button" className="btn btn-sm" onClick={() => copy(it.file.url)}>
              Salin link
            </button>
            <a className="btn btn-sm" href={it.file.url} target="_blank" rel="noopener noreferrer">
              Buka
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
