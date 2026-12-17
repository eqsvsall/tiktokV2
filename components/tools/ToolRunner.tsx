'use client';

import React from 'react';
import type { ToolDef } from '@/lib/tool-types';
import FormRunner from './runners/FormRunner';
import RandomRunner from './runners/RandomRunner';
import SearchRunner from './runners/SearchRunner';
import AutoRunner from './runners/AutoRunner';
import LaheluRunner from './runners/LaheluRunner';
import SholatRunner from './runners/SholatRunner';
import UploaderRunner from './runners/UploaderRunner';
import SoonRunner from './runners/SoonRunner';

/** Picks the right runner for this tool's `kind` — the same dispatch the original app's `tool()` did. */
export default function ToolRunner({ tool }: { tool: ToolDef }) {
  switch (tool.kind) {
    case 'rnd':
      return <RandomRunner tool={tool} />;
    case 'srch':
      return <SearchRunner tool={tool} />;
    case 'xauto':
      return <AutoRunner tool={tool} />;
    case 'lahelu':
      return <LaheluRunner tool={tool} />;
    case 'sholat':
      return <SholatRunner />;
    case 'uploader':
      return <UploaderRunner />;
    case 'soon':
      return <SoonRunner tool={tool} />;
    default:
      return <FormRunner tool={tool} />;
  }
}
