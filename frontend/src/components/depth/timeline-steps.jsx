"use client";

export function TimelineSteps({ steps = [] }) {
  return (
    <ol className="relative border-l border-black/15">
      {steps.map((step, index) => (
        <li
          key={`${step.title}-${index}`}
          className="relative pb-8 pl-7 last:pb-0"
        >
          <span
            aria-hidden="true"
            className="absolute top-1 left-[-5px] h-2.5 w-2.5 rounded-full border-2 border-neutral-100 bg-neutral-900"
          />
          <h3 className="font-serif text-2xl font-normal text-neutral-950">
            {step.title}
          </h3>
          {step.organization && (
            <p className="mt-1 text-sm font-medium text-neutral-700">
              {step.organization}
            </p>
          )}
          {step.date && (
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
              {step.date}
            </p>
          )}
          {step.description && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-600">
              {step.description}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
