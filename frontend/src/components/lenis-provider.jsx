"use client";

import { ReactLenis } from "lenis/react";

export default function LenisProvider({ children }) {
  return (
    <ReactLenis
      root
      options={{
        anchors: true,
        lerp: 0.1,
        respectReducedMotion: true,
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
