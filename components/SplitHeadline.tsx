'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Splits `text` into words and reveals them one by one as the heading scrolls into view:
 * each word slides up out of a clipped mask while it fades in, staggered left to right.
 * `highlight` marks one or more words to render inside the accent box (matches the
 * yellow-boxed word in the reference screenshot) — those words animate the same way.
 */
export default function SplitHeadline({
  text,
  as: Tag = 'h2',
  highlight = [],
  className = '',
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  highlight?: string[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>('.word-inner');

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.055,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        },
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return React.createElement(
    Tag,
    { ref, className: `split-headline ${className}` },
    words.map((word, i) => {
      const isHighlight = highlight.includes(word.replace(/[.,!?]/g, ''));
      return (
        <span className="word" key={`${word}-${i}`}>
          <span className={`word-inner ${isHighlight ? 'word-highlight' : ''}`}>
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      );
    }),
  );
}
