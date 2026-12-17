"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Layers, Wrench } from "lucide-react";
import { TOOLS, CATEGORIES } from "@/lib/tools-data";

gsap.registerPlugin(ScrollTrigger);

function splitWords(text: string, highlightWord?: string) {
  return text.split(" ").map((word, i) => {
    const clean = word.replace(/[.,]/g, "");
    const isHighlight = highlightWord && clean === highlightWord;
    return (
      <span className="word" key={i}>
        {isHighlight ? <span className="hl">{word}</span> : word}{" "}
      </span>
    );
  });
}

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const shapeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = titleRef.current;
    if (!el) return;

    const words = el.querySelectorAll<HTMLElement>(".word");

    if (reduceMotion) {
      words.forEach((w) => {
        w.style.opacity = "1";
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(words, { opacity: 0.1, y: 10 });
      gsap.to(words, {
        opacity: 1,
        y: 0,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "top 35%",
          scrub: 0.6,
        },
      });

      if (shapeRef.current) {
        gsap.to(shapeRef.current, {
          yPercent: 40,
          rotate: 12,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const toolCount = TOOLS.length;
  const categoryCount = CATEGORIES.length - 1;

  return (
    <section className="hero">
      <div className="hero-shape" ref={shapeRef} aria-hidden="true" />
      <div className="container">
        <div className="hero-badge">
          <Sparkles size={16} />
          <span>
            TOOLS PLATFORM &middot; {categoryCount} KATEGORI DALAM SATU TEMPAT
          </span>
        </div>

        <h1 className="hero-title" ref={titleRef}>
          {splitWords("Satu Tempat, Semua TOOLS Kamu Butuh.", "TOOLS")}
        </h1>

        <p className="hero-sub">
          Dari generator meme dan kartu, downloader TikTok &amp; Spotify, stalker
          game, sampai jadwal sholat — semuanya ada di <code>eqsvsall.tools</code>,
          tanpa buka banyak aplikasi.
        </p>

        <div className="hero-actions">
          <a href="#tools" className="btn btn-primary">
            <Wrench size={18} />
            Mulai Pakai Tools
          </a>
          <a href="#tools" className="btn btn-ghost">
            Lihat Semua Kategori
          </a>
        </div>

        <div className="hero-meta-row">
          <span className="meta-pill">
            <Layers size={16} />
            {toolCount} tools tersedia
          </span>
          <span className="meta-pill">
            <Sparkles size={16} />
            {categoryCount} kategori
          </span>
          <span className="meta-pill">
            <Wrench size={16} />
            gratis dipakai
          </span>
        </div>
      </div>
    </section>
  );
}
