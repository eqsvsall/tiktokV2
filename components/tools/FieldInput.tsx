'use client';

import React, { useRef, useState } from 'react';
import type { FieldDef } from '@/lib/tool-types';
import { upload } from '@/lib/tool-engine';

export default function FieldInput({
  field,
  value,
  onChange,
  error,
}: {
  field: FieldDef;
  value: string;
  onChange: (v: string) => void;
  error?: boolean;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const isMedia = field.t === 'image' || field.t === 'video';
  const accept = field.accept || (field.t === 'video' ? 'video/*' : 'image/*');

  const pickFile = () => fileRef.current?.click();

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    try {
      const url = await upload(file);
      onChange(url);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Upload gagal');
    } finally {
      setBusy(false);
    }
  };

  const paste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      onChange(text.trim());
    } catch {
      alert('Izin clipboard ditolak');
    }
  };

  return (
    <div className="field">
      <label>
        {field.l}
        {field.opt && <span className="field-opt"> (opsional)</span>}
      </label>
      <div className="field-row">
        {field.t === 'select' ? (
          <select value={value} onChange={(e) => onChange(e.target.value)} className={error ? 'is-error' : ''}>
            {(field.options || []).map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        ) : (
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={field.ph || (field.uploadOnly ? 'Upload gambar dulu' : isMedia ? 'https://... atau upload' : '')}
            readOnly={field.uploadOnly}
            inputMode={field.numeric ? 'numeric' : undefined}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className={error ? 'is-error' : ''}
          />
        )}
        {isMedia && (
          <button type="button" className={`btn btn-sm ${field.uploadOnly ? 'btn-primary' : ''}`} onClick={pickFile} disabled={busy}>
            {busy ? '...' : 'Upload'}
          </button>
        )}
        {field.t === 'link' && (
          <button type="button" className="btn btn-sm" onClick={paste}>
            Tempel
          </button>
        )}
      </div>
      {isMedia && (
        <input ref={fileRef} type="file" accept={accept} hidden onChange={onFile} />
      )}
      {isMedia && value && /^https?:\/\//.test(value) && (
        <div className="field-preview">
          {field.t === 'video' ? (
            // eslint-disable-next-line jsx-a11y/media-has-caption
            <video src={`${value}#t=0.1`} muted playsInline preload="metadata" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} referrerPolicy="no-referrer" alt="" />
          )}
        </div>
      )}
    </div>
  );
}
