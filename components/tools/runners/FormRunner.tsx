'use client';

import React, { useState } from 'react';
import type { ToolDef } from '@/lib/tool-types';
import { runFormTool, type RunOutcome } from '@/lib/tool-run';
import FieldInput from '../FieldInput';
import ResultView from '../ResultView';
import MediaResult from '../MediaResult';

export default function FormRunner({ tool }: { tool: ToolDef }) {
  const initial: Record<string, string> = {};
  tool.f.forEach((f) => {
    initial[f.k] = typeof f.d === 'function' ? f.d() : f.d || '';
  });
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);

  const set = (k: string, v: string) => setValues((prev) => ({ ...prev, [k]: v }));

  async function submit() {
    const v: Record<string, string> = {};
    const errs: Record<string, boolean> = {};
    let missing: string | null = null;
    tool.f.forEach((f) => {
      let val = (values[f.k] || '').trim();
      if (f.norm && val) val = f.norm(val);
      v[f.k] = val;
      if (!val && !f.opt) {
        errs[f.k] = true;
        missing = missing || (f.uploadOnly ? 'Upload gambar dulu' : `Isi dulu: ${f.l}`);
      }
    });
    setErrors(errs);
    if (missing) {
      setError(missing);
      return;
    }
    setBusy(true);
    setError(null);
    setOutcome(null);
    try {
      const r = await runFormTool(tool, v);
      setOutcome(r);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memproses.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <form
        className="tool-form"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        {tool.f.map((f) => (
          <FieldInput key={f.k} field={f} value={values[f.k] ?? ''} onChange={(v) => set(f.k, v)} error={errors[f.k]} />
        ))}
        <button type="submit" className="btn btn-primary" disabled={busy} style={{ width: '100%', justifyContent: 'center' }}>
          {busy ? 'Memproses...' : 'Proses'}
        </button>
      </form>

      <div className="tool-output">
        {error && (
          <div className="result-error">
            <span>{error}</span>
            <button type="button" className="btn btn-sm" onClick={submit}>
              Coba lagi
            </button>
          </div>
        )}
        {outcome && !error && (outcome.m ? <ResultView result={outcome.m} /> : <MediaResult toolId={tool.id} outcome={outcome} checkerboard={tool.checkerboard} />)}
      </div>
    </div>
  );
}
