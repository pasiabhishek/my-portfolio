"use client";

import { useEffect, useRef } from "react";

function PaperSheet({ id, flipped = false }) {
  return (
    <svg
      aria-hidden="true"
      className={`paper-art${flipped ? " paper-art--flipped" : ""}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`paper-tone-${id}`} x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.68" stopColor="#fbfaf7" />
          <stop offset="1" stopColor="#eeeae2" />
        </linearGradient>
        <linearGradient id={`paper-gloss-${id}`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.46" />
          <stop offset="0.48" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <filter id={`paper-shadow-${id}`} x="-5%" y="-5%" width="110%" height="120%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000000" floodOpacity="0.22" />
        </filter>
        <filter id={`paper-grain-${id}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.72"
            numOctaves="2"
            seed={id === "top" ? "4" : "9"}
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
          <feFuncA type="table" tableValues="0 0.07" />
          </feComponentTransfer>
        </filter>
      </defs>
      <path
        d="M0 0H1440V770L1390 779 1344 767 1296 789 1241 773 1188 790 1143 776 1080 800 1026 778 965 795 918 779 856 801 804 781 749 797 696 779 638 802 585 778 530 797 477 777 419 799 365 778 307 796 251 776 193 794 140 777 84 797 35 779 0 789Z"
        fill={`url(#paper-tone-${id})`}
        filter={`url(#paper-shadow-${id})`}
      />
      <path
        d="M0 0H1440V770L1390 779 1344 767 1296 789 1241 773 1188 790 1143 776 1080 800 1026 778 965 795 918 779 856 801 804 781 749 797 696 779 638 802 585 778 530 797 477 777 419 799 365 778 307 796 251 776 193 794 140 777 84 797 35 779 0 789Z"
        filter={`url(#paper-grain-${id})`}
        opacity="0.28"
      />
      <path
        d="M0 0H1440V770L1390 779 1344 767 1296 789 1241 773 1188 790 1143 776 1080 800 1026 778 965 795 918 779 856 801 804 781 749 797 696 779 638 802 585 778 530 797 477 777 419 799 365 778 307 796 251 776 193 794 140 777 84 797 35 779 0 789Z"
        fill={`url(#paper-gloss-${id})`}
      />
      <path
        d="M0 0H1440V770L1390 779 1344 767 1296 789 1241 773 1188 790 1143 776 1080 800 1026 778 965 795 918 779 856 801 804 781 749 797 696 779 638 802 585 778 530 797 477 777 419 799 365 778 307 796 251 776 193 794 140 777 84 797 35 779 0 789Z"
        fill="none"
        stroke="#d8d4cc"
        strokeOpacity="0.7"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function Home() {
  const introRef = useRef(null);

  useEffect(() => {
    const intro = introRef.current;
    if (!intro) return;

    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const distance = intro.offsetHeight - window.innerHeight;
        const scrolled = Math.max(0, window.scrollY - intro.offsetTop);
        const progress = distance > 0 ? Math.min(1, scrolled / distance) : 1;
        intro.style.setProperty("--scroll-progress", String(progress));
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <main className="bg-[#171717] text-white">
      <section
        ref={introRef}
        className="paper-intro relative min-h-[150svh]"
        aria-label="Introduction"
      >
        <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#171717]">
          <div className="paper-panel paper-panel--top">
            <div className="paper-enter paper-enter--top">
              <PaperSheet id="top" />
            </div>
          </div>
          <div className="paper-panel paper-panel--bottom">
            <div className="paper-enter paper-enter--bottom">
              <PaperSheet id="bottom" flipped />
            </div>
          </div>

          <div
            className="intro-copy"
            style={{ opacity: "calc(1 - var(--scroll-progress, 0))" }}
          >
            <div className="intro-copy-inner">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#b8a98c] sm:text-sm">
                Portfolio
              </p>
              <h1 className="text-5xl font-semibold tracking-[-0.06em] sm:text-7xl md:text-8xl">
                Pasi Abhishek
              </h1>
              <p className="mt-5 text-sm text-white/75 sm:text-lg">
                Software Engineer <span aria-hidden="true">|</span> Web Developer{" "}
                <span aria-hidden="true">|</span> Creative Artist
              </p>
            </div>
            <span className="scroll-cue" aria-hidden="true">
              Scroll to explore
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-24 sm:px-10">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#b8a98c]">
          What I do
        </p>
        <h2 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Building useful things for the web, with a creative eye.
        </h2>
        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {[
            ["01", "Software engineering"],
            ["02", "Web development"],
            ["03", "Creative art"],
          ].map(([number, title]) => (
            <article
              key={number}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-7"
            >
              <p className="text-sm text-[#b8a98c]">{number}</p>
              <h3 className="mt-8 text-xl font-medium">{title}</h3>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
