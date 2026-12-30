"use client";

import { motion } from "motion/react";

/** A repeatable 0–1 value, so each frame looks random without random calls during render. */
const noise = (seed: number) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

export function Equalizer({ tracks, active, frame }: { tracks: number[]; active: boolean; frame: number }) {
  return (
    <div aria-hidden="true" className="flex h-22.5 scale-75 items-center gap-3.5">
      {tracks.map((track, i) => {
        const height = active ? 18 + noise(frame * 7 + i) * (track - 18) * 0.8 : 18;
        const y = active ? noise(frame * 13 + i + 1) * (track - height) : (track - 18) / 2;
        return (
          <span key={i} className="relative w-4.5 rounded-[9px] bg-black/6" style={{ height: track }}>
            <motion.span
              className="absolute inset-x-0 rounded-[9px] bg-linear-to-b from-black/25 to-black"
              initial={false}
              animate={{ top: y, height }}
              transition={{ duration: 0.22 }}
            />
          </span>
        );
      })}
    </div>
  );
}
