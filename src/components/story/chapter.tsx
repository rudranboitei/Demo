"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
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

/**
 * The thread: in at the top centre, round one side of the words, a small loop, out at the bottom centre.
 * So it starts where one section ends and lands where the next begins.
 */
function threadPath(w: number, h: number, flip: boolean) {
  const mid = w / 2;
  const side = flip ? 20 : w - 20;
  const d = flip ? 1 : -1; // direction from the side back to the centre
  return [
    `M ${mid} 8`,
    `C ${mid} 70, ${side} 30, ${side} 112`,
    `L ${side} ${h - 112}`,
    `C ${side} ${h - 50}, ${mid + d * -40} ${h - 72}, ${mid + d * 8} ${h - 48}`,
    `C ${mid + d * 36} ${h - 34}, ${mid + d * 20} ${h - 12}, ${mid} ${h - 26}`,
    `C ${mid - d * 16} ${h - 38}, ${mid} ${h - 24}, ${mid} ${h - 8}`,
  ].join(" ");
}

/** A line of the story. The thread winds around it while the words light up. `@name` is an icon. */
export function Chapter({ line, flip = false }: { line: string; flip?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [{ w, h }, setSize] = useState({ w: 0, h: 0 });
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const drawn = useTransform(() => (still ? 1 : scrollYProgress.get()));

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setSize({ w: element.offsetWidth, h: element.offsetHeight }));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // The orange bead rides the tip of the thread.
  const tip = () => path.current?.getPointAtLength(drawn.get() * path.current.getTotalLength());
  const cx = useTransform(() => tip()?.x ?? w / 2);
  const cy = useTransform(() => tip()?.y ?? 8);
  const words = line.split(" ");

  return (
    <div ref={ref} className="relative mx-auto max-w-xl px-12 py-32 text-center">
      {w > 0 && (
        <svg width={w} height={h} fill="none" aria-hidden="true" className="pointer-events-none absolute top-0 left-0">
          <path d={threadPath(w, h, flip)} strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" className="stroke-amber-900/20" />
          <motion.path ref={path} d={threadPath(w, h, flip)} strokeWidth="2.5" strokeLinecap="round" className="stroke-amber-700" style={{ pathLength: drawn }} />
          <circle cx={w / 2} cy="8" r="4" className="fill-amber-700" />
          <circle cx={w / 2} cy={h - 8} r="4" className="fill-amber-700" />
          {!still && <motion.circle cx={cx} cy={cy} r="6" className="fill-orange-500 stroke-orange-200" strokeWidth="4" />}
        </svg>
      )}
      <p className="relative mx-auto max-w-xs text-2xl leading-snug font-medium tracking-tight text-balance">
        {words.map((word, i) => (
          <Word key={i} text={word} progress={drawn} from={0.15 + (i / words.length) * 0.6} to={0.25 + ((i + 1) / words.length) * 0.6} />
        ))}
      </p>
    </div>
  );
}
