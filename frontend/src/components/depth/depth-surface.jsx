"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

export function DepthSurface({ children, className = "", tilt = 5 }) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [tilt, -tilt]),
    { stiffness: 180, damping: 24, mass: 0.7 },
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-tilt, tilt]),
    { stiffness: 180, damping: 24, mass: 0.7 },
  );

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType === "touch") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.015, y: -3 }}
      transition={{
        scale: { duration: 0.24, ease: "easeOut" },
        y: { duration: 0.24, ease: "easeOut" },
      }}
    >
      <div style={{ transform: "translateZ(16px)" }}>{children}</div>
    </motion.div>
  );
}
