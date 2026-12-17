"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import { CATEGORIES, TOOLS, type ToolCategory } from "@/lib/tools-data";
import { getIcon } from "@/lib/icon-map";

export default function ToolsSection() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<ToolCategory>("Semua");

  const filtered = useMemo(() => {
    return TOOLS.filter((tool) => {
      const matchesCategory = active === "Semua" || tool.category === active;
      const matchesQuery = tool.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, active]);

  return (
    <section className="tools-section" id="tools">
      <div className="container">
        <div className="tools-head">
          <div>
            <div className="tools-eyebrow">Daftar Tools</div>
            <h2 className="tools-title">Cari tools yang kamu butuh</h2>
          </div>

          <div className="search-row">
            <Search />
            <input
              className="search-input"
              type="text"
              placeholder="Cari tools..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Cari tools"
            />
          </div>

          <div className="chips" role="tablist" aria-label="Kategori tools">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className="chip"
                data-active={active === cat}
                onClick={() => setActive(cat)}
                role="tab"
                aria-selected={active === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <p className="tools-count">{filtered.length} tools ditemukan</p>

        {filtered.length > 0 ? (
          <div className="tools-grid">
            {filtered.map((tool, i) => {
              const Icon = getIcon(tool.icon);
              return (
                <motion.div
                  key={tool.id}
                  className="tool-card"
                  tabIndex={0}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
                  whileHover={{ y: -5, rotate: -1 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="tool-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="tool-name">{tool.name}</span>
                  <span className="tool-cat">{tool.category}</span>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">Gak ketemu tools-nya, coba kata kunci lain.</div>
        )}
      </div>
    </section>
  );
}
