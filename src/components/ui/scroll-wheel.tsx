"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { tick } from "@/hooks/tick";

/** A Konark wheel that turns with the page. Tap it to roll back to the top. */
export function ScrollWheel() {
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, (y) => y * 0.25);
  const [shown, setShown] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShown(y > 400));

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {shown && (
          <motion.button
            type="button"
            aria-label="Back to top"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              tick();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 grid size-12 cursor-pointer place-items-center rounded-full bg-black text-amber-200 shadow-lg shadow-black/25"
          >
            <motion.svg viewBox="0 0 48 48" aria-hidden="true" style={{ rotate }} className="size-9 fill-none stroke-current" strokeWidth="2">
              <circle cx="24" cy="24" r="20" />
              <circle cx="24" cy="24" r="5" />
              {Array.from({ length: 8 }, (_, i) => (
                <path key={i} d="M24 19V4" transform={`rotate(${i * 45} 24 24)`} />
              ))}
            </motion.svg>
          </motion.button>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
