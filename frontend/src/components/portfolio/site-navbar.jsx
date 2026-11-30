"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { pageNavigationItems } from "@/lib/site-navigation";

export default function SiteNavbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(pathname !== "/");
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(pathname !== "/" || window.scrollY >= window.innerHeight);
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen, pathname]);

  const isActive = (href) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      aria-hidden={!isVisible}
      inert={!isVisible}
      className={`fixed inset-x-0 top-0 z-50 px-4 pt-3 text-white transition-all duration-300 motion-reduce:transition-none sm:px-5 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full pointer-events-none opacity-0"
      }`}
    >
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/[0.12] bg-[#101010]/90 px-4 py-3 shadow-[0_12px_45px_rgb(0_0_0_/_25%)] backdrop-blur-2xl sm:rounded-full sm:px-5">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="relative shrink-0 font-serif text-base tracking-tight sm:text-lg"
        >
          Pasi Abhishek
          {pathname === "/" && (
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-white"
            />
          )}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {pageNavigationItems.map(({ label, href }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-3 py-2 text-[13px] transition-colors duration-200 hover:text-white ${
                  active ? "text-white" : "text-white/60"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-full bg-white/[0.1] transition-opacity duration-200 ${active ? "opacity-100" : "opacity-0"}`}
                />
                <span className="relative">{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="mailto:pasiabhishek.aazam@gmail.com"
            className="inline-flex min-h-11 items-center rounded-full bg-white px-3.5 text-xs font-semibold text-black transition hover:bg-neutral-200 sm:px-4 sm:text-sm"
          >
            Get in touch
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            ref={menuButtonRef}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white/10 lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-4 flex-col gap-[5px]" aria-hidden="true">
              <span
                className={`h-px w-full bg-current transition-transform ${
                  menuOpen ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-full bg-current transition-transform ${
                  menuOpen ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        <nav
          id="mobile-primary-navigation"
          aria-label="Mobile primary navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`absolute top-[calc(100%+0.5rem)] right-0 left-0 rounded-2xl border border-white/10 bg-[#101010]/95 p-3 shadow-[0_12px_45px_rgb(0_0_0_/_35%)] backdrop-blur-2xl transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none lg:hidden ${
            menuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible pointer-events-none -translate-y-2 opacity-0"
          }`}
        >
          {pageNavigationItems.map(({ label, href }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-white"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
