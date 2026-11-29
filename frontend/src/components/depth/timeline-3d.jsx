"use client";

import { DepthSurface } from "./depth-surface";

const getStatusLabel = (status) => {
  if (status === "done") return "Completed";
  if (status === "current") return "In progress";
  return status;
};

export function Timeline3D({ events = [] }) {
  return (
    <ol className="relative mt-8 before:absolute before:top-3 before:bottom-8 before:left-[0.7rem] before:w-px before:bg-gradient-to-b before:from-neutral-900/50 before:via-neutral-400/40 before:to-transparent">
      {events.map((event) => (
        <li key={event.id} className="relative pb-6 pl-10 last:pb-0">
          <span
            aria-hidden="true"
            className="absolute top-5 left-[0.35rem] z-10 grid size-[0.8rem] place-items-center rounded-full border border-white bg-neutral-900 shadow-[0_0_0_4px_rgb(0_0_0_/_6%),0_4px_8px_rgb(0_0_0_/_18%)]"
          >
            <span className="size-1 rounded-full bg-white" />
          </span>

          <DepthSurface>
            <article className="relative overflow-hidden rounded-xl border border-black/10 bg-[linear-gradient(145deg,#ffffff,#f0f0f0)] p-5 shadow-[0_12px_30px_rgb(0_0_0_/_7%),inset_0_1px_0_rgb(255_255_255_/_90%)] transition-shadow duration-300 hover:shadow-[0_20px_40px_rgb(0_0_0_/_12%),inset_0_1px_0_rgb(255_255_255_/_90%)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-10 size-32 rounded-full bg-white/80 blur-2xl"
              />
              <div className="relative flex flex-wrap items-start justify-between gap-3">
                <h3 className="font-serif text-xl font-medium tracking-tight text-neutral-950">
                  {event.title}
                </h3>
                <p className="shrink-0 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.08em] text-neutral-600 uppercase tabular-nums">
                  {event.time}
                </p>
              </div>
              {event.organization && (
                <p className="relative mt-2 text-sm text-neutral-600">
                  {event.organization}
                </p>
              )}
              {event.description && (
                <p className="relative mt-2 text-sm leading-6 text-neutral-600">
                  {event.description}
                </p>
              )}
              {event.status && (
                <p className="relative mt-4 inline-flex items-center gap-2 text-xs font-medium text-neutral-500">
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${
                      event.status === "current"
                        ? "animate-pulse bg-neutral-900 motion-reduce:animate-none"
                        : "bg-neutral-400"
                    }`}
                  />
                  {getStatusLabel(event.status)}
                </p>
              )}
            </article>
          </DepthSurface>
        </li>
      ))}
    </ol>
  );
}
