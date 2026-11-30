"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DepthSurface } from "./depth-surface";

export function Accordion3D({ items = [], defaultOpen = [] }) {
  const [openItem, setOpenItem] = useState(() => defaultOpen[0] ?? null);
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id) => {
    setOpenItem((current) => (current === id ? null : id));
  };

  return (
    <div className="mt-8 space-y-3 [perspective:1000px]">
      {items.map((item) => {
        const isOpen = openItem === item.id;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <DepthSurface key={item.id}>
            <article className="overflow-hidden rounded-xl border border-black/10 bg-[linear-gradient(145deg,#ffffff,#f0f0f0)] shadow-[0_12px_30px_rgb(0_0_0_/_7%)]">
              <button
                type="button"
                className="group flex w-full items-center justify-between gap-5 px-5 py-4 text-left transition-colors hover:bg-black/[0.025] focus-visible:bg-black/[0.025]"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
              >
                <span className="font-serif text-lg font-medium text-neutral-950">
                  {item.title}
                </span>
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-black/10 text-xl leading-none text-neutral-600 transition-colors group-hover:border-black/20"
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { height: 0, opacity: 0, rotateX: -8 }
                    }
                    animate={{ height: "auto", opacity: 1, rotateX: 0 }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { height: 0, opacity: 0, rotateX: -8 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-black/10 px-5 py-4 text-sm leading-6 text-neutral-600">
                      {item.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          </DepthSurface>
        );
      })}
    </div>
  );
}
