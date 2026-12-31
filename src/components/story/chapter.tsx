"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Icon, type IconName } from "@/components/ui/icon";

function Word({ text, progress, from, to }: { text: string; progress: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(progress, [from, to], [0.12, 1]);
  const scale = useTransform(progress, [from, to], [0.4, 1]);
  return text.startsWith("@") ? (
    <motion.span style={{ opacity, scale }} className="mx-1 inline-block align-middle text-orange-500">
      <Icon name={text.slice(1) as IconName} className="size-6" />
    </motion.span>
  ) : (
    <motion.span style={{ opacity }}>{text} </motion.span>
  );
}

/** A line of the story. The thread draws down to it, then the words light up. `@name` is an icon. */
export function Chapter({ line }: { line: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "end 60%"] });
  const words = line.split(" ");
  return (
    <div ref={ref} className="px-6 py-3 text-center">
      <svg viewBox="0 0 24 56" aria-hidden="true" className="mx-auto mb-3 h-14 w-6">
        <motion.path d="M12 2C2 16 22 30 12 54" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-amber-900/60" style={{ pathLength: scrollYProgress }} />
      </svg>
      <p className="mx-auto max-w-[24ch] text-[24px] leading-snug font-medium tracking-[-0.02em] text-balance">
        {words.map((word, i) => (
          <Word key={i} text={word} progress={scrollYProgress} from={0.25 + (i / words.length) * 0.65} to={0.35 + ((i + 1) / words.length) * 0.65} />
        ))}
      </p>
    </div>
  );
}
