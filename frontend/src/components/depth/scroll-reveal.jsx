"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ScrollReveal({ children, delay = 0, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={
        shouldReduceMotion
          ? undefined
          : { opacity: 1, y: 0 }
      }
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`scroll-reveal ${className}`}
      style={{
        transformOrigin: "top center",
      }}
    >
      {children}
    </motion.div>
  );
}
