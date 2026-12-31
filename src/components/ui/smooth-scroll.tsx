"use client";

import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import { motion, useReducedMotion, useScroll } from "motion/react";

/** Lenis for the whole page, plus a thin reading thread along the top. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll();
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: !still, anchors: true, autoToggle: true, allowNestedScroll: true }}>
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-30 h-0.5 origin-left bg-orange-400" />
      {children}
    </ReactLenis>
  );
}
