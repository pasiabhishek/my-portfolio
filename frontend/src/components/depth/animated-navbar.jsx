"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AnimatedNavbar({ logo, items = [] }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 120);
    const sections = document.querySelectorAll("section[id], footer[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (activeEntry) setActiveHref(`#${activeEntry.target.id}`);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.1, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.header
      className="fixed inset-x-0 top-4 z-50 px-4 text-white sm:top-5 sm:px-5"
      initial={shouldReduceMotion ? false : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/[0.12] bg-[#101010]/85 px-4 py-3 shadow-[0_12px_45px_rgb(0_0_0_/_35%)] backdrop-blur-2xl sm:rounded-full sm:px-5">
        <div className="shrink-0 font-serif text-base tracking-tight sm:text-lg">
          {logo}
        </div>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={
                pathname === item.href || activeHref === item.href
                  ? "page"
                  : undefined
              }
              className={`relative rounded-full px-3 py-2 text-[13px] transition-colors duration-200 hover:text-white ${
                pathname === item.href || activeHref === item.href
                  ? "text-white"
                  : "text-white/60"
              }`}
            >
              {(pathname === item.href || activeHref === item.href) && (
                <motion.span
                  layoutId="active-nav-item"
                  className="absolute inset-0 rounded-full bg-white/[0.1]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white/10 lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-4 flex-col gap-[5px]" aria-hidden="true">
              <span className={`h-px w-full bg-current transition-transform ${menuOpen ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`h-px w-full bg-current transition-transform ${menuOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

      </div>
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[-1] bg-black/55 transition-opacity duration-300 lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
      />
      <motion.nav
        id="mobile-primary-navigation"
        aria-label="Primary navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className="fixed right-0 top-0 z-[-1] flex h-[100dvh] w-[min(84vw,22rem)] flex-col border-l border-white/10 bg-[#101010]/95 px-6 pb-8 pt-24 shadow-[-20px_0_60px_rgb(0_0_0_/_35%)] backdrop-blur-2xl lg:hidden"
        initial={false}
        animate={{ x: menuOpen ? 0 : "100%" }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-white/40">
          Explore
        </p>
        <div className="flex flex-col gap-1">
          {items.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              aria-current={
                pathname === item.href || activeHref === item.href
                  ? "page"
                  : undefined
              }
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base transition ${
                pathname === item.href || activeHref === item.href
                  ? "bg-white/10 text-white"
                  : "text-white/65 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>{item.label}</span>
              <span className="text-xs text-white/30">{String(index + 1).padStart(2, "0")}</span>
            </Link>
          ))}
        </div>
      </motion.nav>
    </motion.header>
  );
}
