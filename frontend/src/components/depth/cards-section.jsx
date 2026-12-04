"use client";

import { RevealCard } from "./reveal-card";

export function CardsSection({ items = [] }) {
  return (
    <div className="mt-6 grid items-stretch gap-5 md:grid-cols-2">
      {items.map(
        ({
          id,
          category,
          title,
          excerpt,
          author,
          date,
          readTime,
          href,
          demoHref,
          technologies = [],
        }) => (
          <RevealCard
            key={id}
            title={title}
            eyebrow={category}
            className="h-full w-full"
          >
            <p>{excerpt}</p>
            {technologies.length > 0 && (
              <ul
                aria-label={`${title} technologies`}
                className="mt-5 flex flex-wrap gap-2"
              >
                {technologies.map((technology) => (
                  <li
                    key={technology}
                    className="border border-black/15 px-2.5 py-1 text-xs text-neutral-600"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            )}
            {(author || date || readTime) && (
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500">
                {author && <span>{author}</span>}
                {date && <span>{date}</span>}
                {readTime && <span>{readTime}</span>}
              </div>
            )}
            {(href || demoHref) && (
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5">
                {href && (
                  <a
                    className="group link-underline inline-flex self-start text-sm text-neutral-800"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub repository <span aria-hidden="true" className="ml-1 link-arrow">↗</span>
                  </a>
                )}
                {demoHref && (
                  <a
                    className="group link-underline inline-flex self-start text-sm text-neutral-800"
                    href={demoHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live project <span aria-hidden="true" className="ml-1 link-arrow">↗</span>
                  </a>
                )}
              </div>
            )}
          </RevealCard>
        ),
      )}
    </div>
  );
}
