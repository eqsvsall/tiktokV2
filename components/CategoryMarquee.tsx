'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ROW_A = ['Downloader', 'Generator', 'Stalker', 'Islami', 'AI', 'Hiburan', 'Bot', 'Anime', 'Info', 'Komik'];
const ROW_B = ['TikTok', 'Instagram', 'Spotify', 'CapCut', 'Fake Chat', 'Fake Lobby FF', 'QR Code', 'Remove BG', 'ASCII', 'MediaFire'];

/**
 * Two rows of category tags that drift sideways as the page scrolls — opposite
 * directions, tied to scroll position (scrub), not to a timer. A scroll-based
 * parallax strip, same technique as Hero's background blobs but horizontal.
 */
export default function CategoryMarquee() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const rowARef = useRef<HTMLDivElement>(null);
  const rowBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(rowARef.current, {
        xPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      });
      gsap.to(rowBRef.current, {
        xPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const loop = (arr: string[]) => [...arr, ...arr, ...arr];

  return (
    <div className="marquee-wrap" ref={sectionRef}>
      <div className="marquee-row marquee-row-a" ref={rowARef}>
        {loop(ROW_A).map((t, i) => (
          <span className="marquee-tag" key={`a-${t}-${i}`}>
            {t}
          </span>
        ))}
      </div>
      <div className="marquee-row marquee-row-b" ref={rowBRef}>
        {loop(ROW_B).map((t, i) => (
          <span className="marquee-tag marquee-tag-alt" key={`b-${t}-${i}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
