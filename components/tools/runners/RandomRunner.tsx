'use client';

import React, { useEffect, useState } from 'react';
import type { ToolDef } from '@/lib/tool-types';
import { API_BASE, smart, NetError } from '@/lib/tool-engine';
import { okUrl } from '@/lib/tool-format';
import MediaResult from '../MediaResult';
import type { RunOutcome } from '@/lib/tool-run';

export default function RandomRunner({ tool }: { tool: ToolDef }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);

  async function load() {
    setBusy(true);
    setError(null);
    const url = `${API_BASE}${tool.p}?_=${Date.now()}`;
    try {
      let r: Response;
      try {
        r = await smart(url, { cache: 'no-store' });
      } catch (e) {
        if (e instanceof NetError && !e.timeout) {
          setOutcome({ src: url });
          return;
        }
        throw e;
      }
      const ct = (r.headers.get('content-type') || '').toLowerCase();
      if (r.ok && !/json|text\//.test(ct)) {
        const b = await r.blob();
        if (!b.size) throw new Error('Gambar kosong dari server.');
        setOutcome({ blob: b.type.startsWith('image/') ? b : new Blob([b], { type: 'image/jpeg' }) });
        return;
      }
      let msg = '';
      try {
        const j: Record<string, any> = await r.json();
        msg = j.message || j.error || '';
        const d = j.data || j.result || {};
        const u = okUrl(j.url || j.image || (typeof d === 'string' ? d : d.url || d.image));
        if (u) {
          setOutcome({ src: u });
          return;
        }
      } catch {
        /* not JSON either */
      }
      throw new Error((typeof msg === 'string' && msg) || `Gagal memuat gambar (HTTP ${r.status})`);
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

  return (
    <div>
      <button type="button" className="btn btn-primary" onClick={load} disabled={busy} style={{ marginBottom: 16 }}>
        {busy ? 'Memuat...' : 'Acak lagi'}
      </button>
      {error && (
        <div className="result-error">
          <span>{error}</span>
          <button type="button" className="btn btn-sm" onClick={load}>
            Coba lagi
          </button>
        </div>
      )}
      {outcome && !error && <MediaResult toolId={tool.id} outcome={outcome} />}
    </div>
  );
}
