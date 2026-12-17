'use client';

import React from 'react';
import { motion } from 'motion/react';
import SplitHeadline from './SplitHeadline';
import Parallax from './Parallax';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Parallax speed={0.25} className="hero-blob hero-blob-a" />
      <Parallax speed={-0.18} className="hero-blob hero-blob-b" />

      <span className="badge">
        <span className="badge-dot" />
        KUMPULAN TOOLS · SEMUA DALAM SATU WEB
      </span>

      <SplitHeadline
        as="h1"
        className="hero-title"
        text="Serba Ada TOOLS Buat Konten Receh Kamu."
        highlight={['TOOLS']}
      />

      <p className="hero-sub">
        Download video TikTok, Instagram, Spotify, sampai CapCut. Generate fake chat, fake lobby FF, QR code, dan
        puluhan tools lain — lewat <span className="chip-mono">52+ tools siap pakai</span>, tanpa iklan nyasar.
      </p>

      <div className="hero-cta">
        <motion.a
          href="#tools"
          className="btn btn-primary"
          whileHover={{ y: -2 }}
          whileTap={{ y: 2, boxShadow: '0 0 0 0 var(--line)' }}
        >
          <BoltIcon />
          Mulai Pakai
        </motion.a>
        <motion.a
          href="#kategori"
          className="btn btn-ghost"
          whileHover={{ y: -2 }}
          whileTap={{ y: 2, boxShadow: '0 0 0 0 var(--line)' }}
        >
          <ListIcon />
          Lihat Semua Kategori
        </motion.a>
      </div>
    </section>
  );
}

function BoltIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
    </svg>
  );
}
