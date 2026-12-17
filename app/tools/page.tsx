'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { ToolIcon } from '@/components/tools/tool-icon';
import Navbar from '@/components/Navbar';

export default function ToolsCatalog() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Semua');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const c = params.get('cat');
    if (c && CATEGORIES.includes(c)) setCat(c);
  }, []);

  const filtered = useMemo(() => {
    const k = q.trim().toLowerCase();
    return TOOLS.filter((t) => (cat === 'Semua' || t.c === cat) && (!k || `${t.n} ${t.c}`.toLowerCase().includes(k)));
  }, [q, cat]);

  return (
    <main>
      <Navbar />
      <section className="section" style={{ paddingTop: 36 }}>
        <h1 className="section-title" style={{ marginBottom: 20 }}>
          Semua TOOLS
        </h1>

        <div className="search-box" style={{ marginBottom: 14 }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari tools..." autoComplete="off" />
        </div>

        <div className="chips-row">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className={`chip ${c === cat ? 'chip-on' : ''}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>

        <motion.div className="catalog-grid" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.025 } } }}>
          {filtered.map((t) => (
            <motion.div key={t.id} variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}>
              <Link href={`/tools/${t.id}`} className="catalog-card">
                <span className="catalog-card-icon">
                  <ToolIcon name={t.icon} />
                </span>
                <b>{t.n}</b>
                <span>{t.c}</span>
              </Link>
            </motion.div>
          ))}
          {filtered.length === 0 && <p className="section-sub">Tidak ditemukan.</p>}
        </motion.div>
      </section>
    </main>
  );
}
