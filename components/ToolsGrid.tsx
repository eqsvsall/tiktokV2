'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import SplitHeadline from './SplitHeadline';
import { VideoIcon, UsersIcon, CrosshairIcon, BookIcon, BotIcon, SmileIcon, EraserIcon, QrIcon, ArrowIcon } from './icons';

const TOOLS = [
  { id: 'tiktok', icon: VideoIcon, name: 'TikTok & Instagram', cat: 'Downloader', desc: 'Download video tanpa watermark, lengkap sama caption dan statistiknya.' },
  { id: 'fakeff4', icon: UsersIcon, name: 'Fake Lobby FF', cat: 'Generator', desc: 'Bikin screenshot lobby Free Fire duo sampai 5 orang, nickname bebas.' },
  { id: 'ff', icon: CrosshairIcon, name: 'Stalker FF & Roblox', cat: 'Stalker', desc: 'Cek statistik akun game cuma modal ID atau username.' },
  { id: 'removebg', icon: EraserIcon, name: 'Remove Background', cat: 'Tools', desc: 'Hapus background foto otomatis, hasil PNG transparan.' },
  { id: 'toqr', icon: QrIcon, name: 'To QR Code', cat: 'Tools', desc: 'Ubah link atau gambar jadi QR code langsung pakai.' },
  { id: 'chatgpt', icon: BotIcon, name: 'ChatGPT Pro', cat: 'AI', desc: 'Tanya apa aja, jawaban langsung tanpa perlu akun.' },
  { id: 'quran', icon: BookIcon, name: 'Quran & Jadwal Sholat', cat: 'Islami', desc: 'Audio murottal per surat dan jadwal sholat harian.' },
  { id: 'lahelu', icon: SmileIcon, name: 'Lahelu & Sound Effect', cat: 'Hiburan', desc: 'Cari meme dan sound effect receh buat konten kamu.' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function ToolsGrid() {
  return (
    <section className="section" id="tools">
      <SplitHeadline as="h2" className="section-title" text="Beberapa TOOLS Favorit Orang." highlight={['TOOLS']} />
      <p className="section-sub">Ini baru sebagian — total ada 51+ tools di 11 kategori, nambah terus.</p>

      <motion.div className="tools-grid" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
        {TOOLS.map((t) => (
          <motion.div
            key={t.name}
            variants={item}
            whileHover={{ y: -6, rotate: -0.6 }}
            whileTap={{ y: 1, rotate: 0, boxShadow: '0 0 0 0 var(--line)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <Link href={`/tools/${t.id}`} className="tool-card">
              <span className="tool-icon">
                <t.icon />
              </span>
              <span className="tool-cat">{t.cat}</span>
              <h3 className="tool-name">{t.name}</h3>
              <p className="tool-desc">{t.desc}</p>
              <span className="tool-arrow">
                <ArrowIcon width={16} height={16} />
              </span>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      <Link href="/tools" className="btn btn-ghost" style={{ marginTop: 24 }}>
        Lihat semua 51+ tools
      </Link>
    </section>
  );
}
