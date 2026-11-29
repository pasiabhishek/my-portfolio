"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DepthSurface } from "./depth-surface";

export function StackScroll3D({ height = 400, cards = [] }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative [perspective:1200px]">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          className="sticky top-20"
          style={{ height, zIndex: index + 1 }}
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 48, rotateX: -10, scale: 0.96 }
          }
          whileInView={
            shouldReduceMotion
              ? undefined
              : { opacity: 1, y: 0, rotateX: 0, scale: 1 }
          }
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.75,
            delay: shouldReduceMotion ? 0 : index * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <DepthSurface className="h-full">
            <div className="h-full">{card}</div>
          </DepthSurface>
        </motion.div>
      ))}
    </div>
  );
}
