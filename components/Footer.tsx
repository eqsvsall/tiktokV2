'use client';

import React from 'react';
import { motion } from 'motion/react';
import SplitHeadline from './SplitHeadline';

export default function Footer() {
  return (
    <>
      <section className="section cta-section" id="tentang">
        <SplitHeadline as="h2" className="section-title section-title-center" text="Udah Siap Coba TOOLS-nya?" highlight={['TOOLS-nya']} />
        <p className="section-sub section-sub-center">Nggak perlu daftar, nggak perlu bayar. Tinggal pilih tools-nya, langsung pakai.</p>
        <motion.a href="/tools" className="btn btn-primary btn-lg" whileHover={{ y: -2 }} whileTap={{ y: 2, boxShadow: '0 0 0 0 var(--line)' }}>
          Buka Semua Tools
        </motion.a>
      </section>

      <footer className="footer">
        <div className="footer-brand">
          <span className="brand-mark">E</span>
          <span className="brand-name">EQSVSALL.TOOLS</span>
        </div>
        <p className="footer-note">Dibuat oleh eqsvsall. Kumpulan tools gratis, dipakai sesuka hati.</p>
      </footer>
    </>
  );
}
