"use client";

import "@/styles/depth-motion.css";
import { Marquee } from "./marquee";
import { DepthSurface } from "./depth-surface";

export function TestimonialWall({ items = [] }) {
  const cards = items.map(({ quote, name, role }) => (
    <DepthSurface key={name} className="testimonial-marquee-card-shell" tilt={8}>
      <figure
        className="testimonial-marquee-card relative flex min-h-56 w-[min(80vw,22rem)] flex-col justify-between overflow-hidden rounded-2xl border border-white/80 bg-[linear-gradient(145deg,#ffffff,#e9e9e9_72%,#dcdcdc)] p-6 text-neutral-950 shadow-[0_8px_0_rgb(0_0_0_/_12%),0_24px_50px_rgb(0_0_0_/_12%),inset_0_1px_0_rgb(255_255_255_/_95%)]"
      >
        <span
          aria-hidden="true"
          className="relative z-10 font-serif text-5xl leading-none text-black/20"
          style={{ transform: "translateZ(32px)" }}
        >
          “
        </span>
        <blockquote
          className="relative z-10 mt-3 flex-1 font-serif text-lg leading-7 text-neutral-800"
          style={{ transform: "translateZ(24px)" }}
        >
          {quote}
        </blockquote>
        <figcaption
          className="relative z-10 mt-6 border-t border-black/10 pt-4"
          style={{ transform: "translateZ(38px)" }}
        >
          <span className="block text-sm font-semibold tracking-wide">
            {name}
          </span>
          {role && (
            <span className="mt-1 block text-xs text-neutral-500">{role}</span>
          )}
        </figcaption>
      </figure>
    </DepthSurface>
  ));

  return (
    <div className="space-y-3">
      <Marquee
        items={cards}
        className="testimonial-marquee"
        duration={72}
        direction="forward"
        repeatCount={2}
        itemClassName="shrink-0 py-3"
      />
      <Marquee
        items={cards}
        className="testimonial-marquee"
        duration={88}
        direction="backward"
        repeatCount={2}
        itemClassName="shrink-0 py-3"
      />
    </div>
  );
}
