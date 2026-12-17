'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import SplitHeadline from './SplitHeadline';

const CATEGORIES: { name: string; count: number }[] = [
  { name: 'Generator', count: 15 },
  { name: 'Tools', count: 10 },
  { name: 'Downloader', count: 8 },
  { name: 'Info', count: 4 },
  { name: 'Stalker', count: 3 },
  { name: 'Hiburan', count: 3 },
  { name: 'Islami', count: 2 },
  { name: 'Bot', count: 2 },
  { name: 'Anime', count: 2 },
  { name: 'Komik', count: 1 },
  { name: 'AI', count: 1 },
];

const TOTAL = CATEGORIES.reduce((n, c) => n + c.count, 0);

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, scale: 0.9, y: 14 }, show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring' as const, stiffness: 260, damping: 20 } } };

export default function CategoryStats() {
  return (
    <section className="section section-tint" id="kategori">
      <SplitHeadline as="h2" className="section-title" text="Satu Web, 11 Kategori." />
      <p className="section-sub">
        Total <span className="chip-mono">{TOTAL}+ tools</span> aktif, gratis dipakai kapan aja tanpa perlu login.
      </p>

      <motion.div className="cat-grid" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
        {CATEGORIES.map((c) => (
          <motion.div key={c.name} variants={item} whileHover={{ y: -4 }}>
            <Link href={`/tools?cat=${encodeURIComponent(c.name)}`} className="cat-card">
              <span className="cat-count">{c.count}</span>
              <span className="cat-name">{c.name}</span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
