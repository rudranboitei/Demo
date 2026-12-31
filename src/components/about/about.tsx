"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from "motion/react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutSection, photos } from "@/data/about";
import { tick } from "@/hooks/tick";

/** One pegged print. It swings like a pendulum when the line moves. */
function Print({ photo, index, velocity }: { photo: (typeof photos)[number]; index: number; velocity: MotionValue<number> }) {
  const [flipped, setFlipped] = useState(false);
  const still = useReducedMotion();
  const push = useTransform(velocity, [-1800, 1800], [16, -16]);
  const swing = useSpring(push, { stiffness: 90 + (index % 3) * 25, damping: 5 });
  const rotate = useTransform(swing, (angle) => photo.tilt + (still ? 0 : angle));
  const face = "absolute inset-0 bg-white p-2 shadow-xl ring-1 shadow-black/20 ring-black/5 [backface-visibility:hidden]";

  return (
    <li className="relative h-92 w-60 shrink-0 snap-center">
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" className="absolute top-0 left-0 h-10 w-full">
        <path d="M0 6Q50 42 100 6" fill="none" className="stroke-amber-900/60" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <motion.div style={{ rotate }} className="absolute top-6 left-5 h-76 w-50 origin-top">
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
  const line = useRef<HTMLUListElement>(null);
  const { scrollX } = useScroll({ container: line });
  const velocity = useVelocity(scrollX);
  const move = (direction: number) => {
    tick();
    line.current?.scrollBy({ left: direction * 240, behavior: "smooth" });
  };
  const arrow = "size-11 rounded-full border border-neutral-200 text-[18px] active:scale-90";

  return (
    <MotionConfig reducedMotion="user">
      <section id="about" aria-label="About me" className="py-16 text-center">
        <div className="px-5">
          <SectionHeading {...aboutSection} />
          <p className="text-[13px] text-neutral-500">Swipe the line to swing the photos. Tap one to read its back.</p>
        </div>
        <ul ref={line} className="mx-auto mt-6 flex max-w-240 snap-x snap-mandatory overflow-x-auto px-[calc(50%-7.5rem)] pt-3 pb-4 [scrollbar-width:none]">
          {photos.map((photo, i) => (
            <Print key={photo.label} photo={photo} index={i} velocity={velocity} />
          ))}
        </ul>
        <div className="flex justify-center gap-3">
          <Button aria-label="Previous photo" onClick={() => move(-1)} className={arrow}>←</Button>
          <Button aria-label="Next photo" onClick={() => move(1)} className={arrow}>→</Button>
        </div>
      </section>
    </MotionConfig>
  );
}
