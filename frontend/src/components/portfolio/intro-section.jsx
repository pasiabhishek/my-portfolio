"use client";

import { useCallback, useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { DepthSurface } from "@/components/depth";
import PaperSheet from "@/components/portfolio/paper-sheet";

export default function IntroSection() {
  const introRef = useRef(null);

  const updateProgress = useCallback((scrollPosition) => {
    const intro = introRef.current;
    if (!intro) return;

    const distance = intro.offsetHeight - window.innerHeight;
    const scrolled = Math.max(0, scrollPosition - intro.offsetTop);
    const progress = distance > 0 ? Math.min(1, scrolled / distance) : 1;
    intro.style.setProperty("--scroll-progress", String(progress));
  }, []);

  const lenis = useLenis(
    (instance) => {
      if (!window.matchMedia("(max-width: 767px)").matches) {
        updateProgress(instance.scroll);
      }
    },
    [updateProgress],
  );

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    let frame = 0;

    const updateMobileProgress = () => {
      const intro = introRef.current;
      if (!intro) return;

      const distance = intro.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -intro.getBoundingClientRect().top);
      const progress = distance > 0 ? Math.min(1, scrolled / distance) : 1;
      intro.style.setProperty("--scroll-progress", String(progress));
    };

    const handleScroll = () => {
      if (!mobileQuery.matches || frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateMobileProgress();
      });
    };

    const handleResize = () => {
      if (mobileQuery.matches) {
        updateMobileProgress();
      } else {
        updateProgress(lenis?.scroll ?? window.scrollY);
      }
    };

    handleResize();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [lenis, updateProgress]);

  return (
    <section
      ref={introRef}
      className="paper-intro relative min-h-[150svh]"
      aria-label="Introduction"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#050505] text-white">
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
            <DepthSurface>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#d4d4d4] sm:text-sm">
                Portfolio
              </p>
              <h1 className="max-w-full break-words font-serif text-[clamp(2.5rem,10.8vw,3.75rem)] leading-none font-normal tracking-[-0.035em] sm:text-8xl md:text-9xl">
                Pasi Abhishek
              </h1>
              <p className="mt-3 max-w-full text-balance font-serif text-[clamp(1.25rem,5vw,1.75rem)] text-white/80 sm:text-3xl">
                also known as Master Aazam
              </p>
              <p className="mt-5 max-w-full text-balance text-xs text-white/75 sm:text-lg">
                Software Engineer · Web Developer · Creative Artist
              </p>
            </DepthSurface>
          </div>
          <span className="scroll-cue" aria-hidden="true">
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
