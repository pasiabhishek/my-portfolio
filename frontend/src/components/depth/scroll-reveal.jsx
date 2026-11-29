"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ScrollReveal({ children, delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 40, filter: "blur(8px)", scale: 0.99 }
      }
      whileInView={
        shouldReduceMotion
          ? undefined
          : { opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }
      }
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.95,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        transformOrigin: "top center",
      }}
    >
      {children}
    </motion.div>
  );
}
