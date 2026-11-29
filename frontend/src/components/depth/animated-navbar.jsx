"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function AnimatedNavbar({
  className = "",
  logo,
  items = [],
  actions,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY >= window.innerHeight);
    };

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

  if (!isVisible) return null;

  return (
    <motion.header
      className={`${className} z-50 mx-0 mt-0 w-[100dvw] max-w-none border-b border-white/10 bg-black/90 px-4 py-3 text-white shadow-[0_16px_40px_rgb(0_0_0_/_35%)] backdrop-blur-xl sm:px-5`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 md:grid-cols-[1fr_auto_1fr] md:gap-x-6">
        <div className="font-serif text-lg font-normal tracking-tight">
          {logo}
        </div>

        <nav
          aria-label="Primary navigation"
          className="col-span-2 row-start-2 flex w-full items-center justify-center gap-1 overflow-x-auto whitespace-nowrap md:col-span-1 md:row-auto md:w-auto"
        >
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={activeHref === item.href ? "location" : undefined}
              className={`rounded-xl px-3 py-2 text-sm transition hover:bg-white/5 hover:text-white ${
                activeHref === item.href
                  ? "bg-white/10 text-white"
                  : "text-white/65"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-2">{actions}</div>
      </div>
    </motion.header>
  );
}
