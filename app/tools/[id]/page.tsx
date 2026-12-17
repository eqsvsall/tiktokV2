import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { TOOLS, getTool } from '@/lib/tools-data';
import { ToolIcon } from '@/components/tools/tool-icon';
import ToolRunner from '@/components/tools/ToolRunner';
import Navbar from '@/components/Navbar';

export function generateStaticParams() {
  return TOOLS.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tool = getTool(id);
  return { title: tool ? `${tool.n} — EQSVSALL.TOOLS` : 'Tool tidak ditemukan — EQSVSALL.TOOLS' };
}

export default async function ToolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tool = getTool(id);
  if (!tool) notFound();

  return (
    <main>
      <Navbar />
      <section className="tool-page">
        <Link href="/tools" className="btn btn-sm" style={{ marginBottom: 20 }}>
          Kembali
        </Link>
        <div className="tool-page-head">
          <span className="tool-page-icon">
            <ToolIcon name={tool.icon} width={24} height={24} />
          </span>
          <div>
            <h1>{tool.n}</h1>
            <p>{tool.c}</p>
          </div>
        </div>
        <ToolRunner tool={tool} />
      </section>
    </main>
  );
}
