"use client";

import Image from "next/image";
import { DepthSurface } from "./depth-surface";
import { ScrollReveal } from "./scroll-reveal";

export function Bookshelf3D({ books = [] }) {
  return (
    <ScrollReveal>
      <div
        role="list"
        aria-label="Featured books"
        className="relative grid min-h-72 grid-cols-2 items-end gap-4 px-2 pb-10 pt-8 [perspective:1000px] sm:gap-6"
      >
        <div
          aria-hidden="true"
          className="absolute right-0 bottom-5 left-0 h-3 rounded-sm bg-neutral-800 shadow-[0_10px_16px_rgb(0_0_0_/_22%)]"
        />
        <div
          aria-hidden="true"
          className="absolute right-0 bottom-3 left-0 h-2 rounded-sm bg-neutral-500"
        />
        {books.map(({ title, color, cover, subtitle }) => (
          <div
            key={title}
            role="listitem"
            aria-label={title}
            className="relative z-10 flex justify-center"
          >
            <DepthSurface className="w-full max-w-36">
              <article
                className="relative flex h-56 items-center justify-center overflow-hidden rounded-r-md rounded-l-sm border border-white/25 px-3 py-5 text-center text-white shadow-[8px_12px_18px_rgb(0_0_0_/_22%)]"
                style={{
                  backgroundColor: color,
                  transform: "rotateY(-10deg)",
                  transformStyle: "preserve-3d",
                }}
              >
                {cover && (
                  <Image
                    src={cover}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 144px, calc(50vw - 32px)"
                    className="object-cover"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-3 bg-black/20"
                  style={{ transform: "translateZ(4px)" }}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-2 rounded-sm border border-white/25"
                  style={{ transform: "translateZ(6px)" }}
                />
                {!cover && (
                  <span
                    className="relative z-10 font-serif text-sm leading-5 font-semibold [text-shadow:0_1px_3px_rgb(0_0_0_/_55%)]"
                    style={{ transform: "translateZ(12px)" }}
                  >
                    {title}
                  </span>
                )}
                {!cover && subtitle && (
                  <span
                    className="absolute right-3 bottom-5 left-3 z-10 text-[0.65rem] leading-4 text-white/85"
                    style={{ transform: "translateZ(12px)" }}
                  >
                    {subtitle}
                  </span>
                )}
              </article>
            </DepthSurface>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}
