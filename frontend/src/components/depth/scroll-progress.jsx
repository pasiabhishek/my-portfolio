"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-white/10"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-white via-neutral-400 to-neutral-950 shadow-[0_0_12px_rgb(255_255_255_/_30%)]"
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : scaleX }}
      />
    </div>
  );
}
