'use client';

import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="navbar">
      <Link href="/" className="brand">
        <span className="brand-mark">E</span>
        <span className="brand-name">
          EQSVSALL<span className="brand-dot">.</span>TOOLS
        </span>
      </Link>
      <nav className="nav-links">
        <Link href="/tools">Tools</Link>
        <Link href="/#kategori">Kategori</Link>
        <Link href="/#tentang">Tentang</Link>
      </nav>
      <Link href="/tools" className="btn btn-sm">
        Buka Tools
      </Link>
    </header>
  );
}
