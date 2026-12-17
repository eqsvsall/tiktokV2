import React from 'react';
import type { ToolDef } from '@/lib/tool-types';

export default function SoonRunner({ tool }: { tool: ToolDef }) {
  return (
    <div className="result-card">
      <b>Belum tersedia di versi web ini</b>
      <p className="section-sub" style={{ margin: '8px 0 0' }}>
        {tool.hint || 'Tool ini masih dalam pengembangan untuk versi EQSVSALL.TOOLS yang baru.'}
      </p>
    </div>
  );
}
