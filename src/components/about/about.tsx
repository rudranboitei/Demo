"use client";

import { useLenis } from "lenis/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { MotionConfig, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from "motion/react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutSection, photos } from "@/data/about";
import { tick } from "@/hooks/tick";
import { useWheelSound } from "@/hooks/wheel-sound";

/** Scroll distance between two prints; matches their `w-60` width. */
const STEP = 240;

/** Wheel clicks between two prints. */
const NOTCHES = 6;

/** One pegged print. It swings like a pendulum when the line moves. */
function Print({ photo, index, x, velocity, onReach }: { photo: (typeof photos)[number]; index: number; x: MotionValue<number>; velocity: MotionValue<number>; onReach: (index: number) => void }) {
  const [flipped, setFlipped] = useState(false);
  const still = useReducedMotion();
  const push = useTransform(velocity, [-1800, 1800], [-16, 16]);
  const swing = useSpring(push, { stiffness: 90 + (index % 3) * 25, damping: 5 });
  const rotate = useTransform(swing, (angle) => photo.tilt + (still ? 0 : angle));
  // The print passing the middle comes forward.
  const scale = useTransform(x, [-(index + 1) * STEP, -index * STEP, -(index - 1) * STEP], [0.9, 1.06, 0.9]);
  const face = "absolute inset-0 bg-white p-2 shadow-xl ring-1 shadow-black/20 ring-black/5 [backface-visibility:hidden]";

  return (
    <li onFocus={(e) => e.target.matches(":focus-visible") && onReach(index)} className="relative h-92 w-60 shrink-0">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" className="absolute top-0 left-0 h-10 w-full">
        <path d="M0 6Q50 42 100 6" fill="none" className="stroke-amber-900/60" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <motion.div style={{ rotate, scale }} className="absolute top-6 left-5 h-76 w-50 origin-top">
        <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-9 w-3.5 -translate-x-1/2 rounded-sm bg-linear-to-r from-amber-700 via-amber-500 to-amber-800 shadow-md">
          <span className="absolute top-4 -left-0.5 h-1 w-4.5 rounded-full bg-neutral-400" />
        </span>
        <Button
          aria-pressed={flipped}
          aria-label={`${photo.label}: ${flipped ? photo.note : "show the story"}`}
          onClick={() => {
            tick();
            setFlipped(!flipped);
          }}
          className="block size-full [perspective:1000px]"
        >
          <motion.span initial={false} animate={{ rotateY: flipped ? 180 : 0 }} transition={{ type: "spring", stiffness: 160, damping: 18 }} className="relative block size-full [transform-style:preserve-3d]">
            <span className={face}>
              <Image src={photo.src} alt="" sizes="200px" draggable={false} className="aspect-[4/5] w-full object-cover" />
              <span className="mt-3 block text-center text-[15px] font-medium">{photo.label}</span>
            </span>
            <span className={`${face} flex flex-col items-center justify-center gap-3 bg-amber-50 px-5 text-center [transform:rotateY(180deg)]`}>
              <span className="text-[13px] text-neutral-500">{photo.label}</span>
              <span className="text-[17px] leading-snug text-balance">{photo.note}</span>
            </span>
          </motion.span>
        </Button>
      </motion.div>
    </li>
  );
}

export function About() {
  const track = useRef<HTMLDivElement>(null);
  const distance = (photos.length - 1) * STEP;
  // Vertical scrolling drives the line sideways while the section is pinned.
  const pin = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, () => {
    if (!track.current || !pin.current) return 0;
    const travelled = parseFloat(getComputedStyle(pin.current).top) - track.current.getBoundingClientRect().top;
    return Math.min(1, Math.max(0, travelled / distance));
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const velocity = useVelocity(x);
  const [active, setActive] = useState(0);
  const sound = useWheelSound();
  const notch = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.round(p * (photos.length - 1)));
    const next = Math.round(p * (photos.length - 1) * NOTCHES);
    if (next === notch.current) return;
    notch.current = next;
    sound.roll(next % NOTCHES === 0);
  });

  const lenis = useLenis();
  const reach = (index: number) => {
    const top = (track.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
    lenis?.scrollTo(top - parseFloat(getComputedStyle(pin.current!).top) + index * STEP);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="about" aria-label="About me" className="text-center">
        <div ref={track} style={{ height: `calc(36rem + ${distance}px)` }}>
          <div ref={pin} className="sticky top-[max(0px,calc(50svh-18rem))] flex h-144 flex-col justify-center overflow-x-clip">
            <div className="px-5">
              <SectionHeading {...aboutSection} />
              <p className="text-[13px] text-neutral-500">Keep scrolling to move the line. Tap a photo to read its back.</p>
            </div>
            <div className="mx-auto mt-6 w-full max-w-240 pt-3">
              <motion.ul style={{ x }} className="flex px-[calc(50%-7.5rem)]">
                {photos.map((photo, i) => (
                  <Print key={photo.label} photo={photo} index={i} x={x} velocity={velocity} onReach={reach} />
                ))}
              </motion.ul>
            </div>
            <div aria-hidden="true" className="mx-auto mt-6 h-1 w-40 overflow-hidden rounded-full bg-neutral-200">
              <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-black" />
            </div>
            <div className="mt-2 flex items-center justify-center gap-3">
              <p className="text-xs text-neutral-500 tabular-nums">{active + 1} of {photos.length}</p>
              <Button variant="pill" aria-pressed={sound.on} onClick={sound.toggle}>
                {sound.on ? "🔊 Sound on" : "🔈 Turn sound on"}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
