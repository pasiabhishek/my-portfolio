"use client";

import { RevealCard } from "./reveal-card";

export function CardsSection({ items = [] }) {
  return (
    <div className="mt-6 grid items-stretch gap-5 md:grid-cols-2">
      {items.map(
        ({ id, category, title, excerpt, author, date, readTime, href }) => (
          <RevealCard
            key={id}
            title={title}
            eyebrow={category}
            className="h-full w-full"
          >
            <p>{excerpt}</p>
            {(author || date || readTime) && (
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500">
                {author && <span>{author}</span>}
                {date && <span>{date}</span>}
                {readTime && <span>{readTime}</span>}
              </div>
            )}
            {href && (
              <a
                className="mt-auto inline-flex self-start pt-5 text-sm text-neutral-800 underline-offset-4 hover:underline"
                href={href}
                target="_blank"
                rel="noreferrer"
              >
                View project ↗
              </a>
            )}
          </RevealCard>
        ),
      )}
    </div>
  );
}
