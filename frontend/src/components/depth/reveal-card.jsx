"use client";

import { DepthSurface } from "./depth-surface";
import { ScrollReveal } from "./scroll-reveal";

export function RevealCard({
  title,
  eyebrow,
  className = "",
  children,
}) {
  return (
    <ScrollReveal>
      <DepthSurface className={className}>
        <article className="relative flex h-full min-h-72 flex-col overflow-hidden rounded-lg border border-black/10 bg-[linear-gradient(145deg,#ffffff,#f0f0f0)] p-6 shadow-[0_18px_45px_rgb(0_0_0_/_7%)]">
          <span
            aria-hidden="true"
            className="absolute -top-10 -right-10 size-32 rounded-full bg-black/5 blur-2xl"
          />
          {eyebrow && (
            <p className="relative text-[0.65rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
              {eyebrow}
            </p>
          )}
          <h3 className="relative mt-4 font-serif text-3xl leading-tight text-neutral-950">
            {title}
          </h3>
          <div className="relative mt-4 flex flex-1 flex-col text-sm leading-7 text-neutral-600">
            {children}
          </div>
        </article>
      </DepthSurface>
    </ScrollReveal>
  );
}
