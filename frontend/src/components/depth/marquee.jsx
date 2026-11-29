export function Marquee({
  items,
  className = "",
  duration = 36,
  direction = "forward",
  repeatCount = 8,
  itemClassName = "whitespace-nowrap py-[0.7rem] font-serif text-[1.05rem] text-neutral-700",
}) {
  return (
    <div
      className={`group overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] ${className}`}
      data-direction={direction}
    >
      <div
        className={`flex w-max animate-marquee-scroll motion-reduce:animate-none group-hover:[animation-play-state:paused] ${direction === "backward" ? "[animation-direction:reverse]" : ""}`}
        style={{ "--marquee-duration": `${duration}s` }}
      >
        {Array.from({ length: repeatCount }, (_, copyIndex) => (
          <ul
            key={copyIndex}
            className="flex shrink-0 gap-10 pr-3"
            aria-hidden={copyIndex > 0 ? "true" : undefined}
          >
            {items.map((item, itemIndex) => (
              <li
                key={`${copyIndex}-${itemIndex}`}
                className={itemClassName}
              >
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
