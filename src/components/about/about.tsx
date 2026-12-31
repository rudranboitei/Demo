"use client";

import Image from "next/image";
import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutSection, facts, intro, photos } from "@/data/about";
import { tick } from "@/hooks/tick";

export function About() {
  const [count, setCount] = useState(0);
  const total = photos.length;
  const top = count % total;
  const next = () => {
    tick();
    setCount((n) => n + 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="about" aria-label="About me" className="overflow-x-clip px-5 py-16 text-center">
        <SectionHeading {...aboutSection} />
        <div className="mx-auto mt-8 grid max-w-220 items-center gap-12 text-left md:grid-cols-2">
          {/* A pile of prints: drag or tap the top one to move it to the back. */}
          <div className="mx-auto w-full max-w-72">
            <div className="relative aspect-[3/4]">
              {photos.map((photo, i) => {
                const depth = (i - top + total) % total;
                const thrown = count > 0 && depth === total - 1;
                return (
                  <motion.figure
                    key={photo.caption}
                    aria-hidden={depth !== 0}
                    drag={depth === 0 ? "x" : false}
                    dragSnapToOrigin
                    onDragEnd={(_, info) => Math.abs(info.offset.x) > 70 && next()}
                    onTap={depth === 0 ? next : undefined}
                    initial={false}
                    animate={{ x: thrown ? [null, 250, 0] : 0, y: Math.min(depth, 3) * 7, scale: 1 - Math.min(depth, 3) * 0.035, rotate: photo.tilt }}
                    whileHover={depth === 0 ? { rotate: 0, y: -6 } : undefined}
                    whileDrag={{ scale: 1.04, rotate: 0 }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    style={{ zIndex: total - depth }}
                    className="absolute inset-0 cursor-grab touch-pan-y bg-white p-2.5 pb-3 shadow-xl ring-1 shadow-black/20 ring-black/5 select-none active:cursor-grabbing"
                  >
                    <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-amber-100/75 shadow-sm" />
                    <Image src={photo.src} alt={photo.caption} sizes="288px" draggable={false} className="aspect-[4/5] w-full object-cover" />
                    <figcaption className="mt-3 text-center text-[13px] text-neutral-600">{photo.caption}</figcaption>
                  </motion.figure>
                );
              })}
            </div>
            <div className="mt-8 flex items-center justify-between text-[12px] text-neutral-500">
              <span className="tabular-nums">{top + 1} of {total}</span>
              <Button variant="pill" onClick={next} className="px-4 active:scale-95">Next photo</Button>
            </div>
          </div>

          <div>
            {intro.map((text) => (
              <p key={text} className="mb-4 text-[17px] leading-relaxed text-pretty">{text}</p>
            ))}
            <ul className="mt-6 border-t border-neutral-200">
              {facts.map((fact) => (
                <li key={fact.label} className="group flex items-center gap-3.5 border-b border-neutral-200 py-3.5">
                  <Icon name={fact.icon} className="transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-12" />
                  <span>
                    <span className="block text-[15px] font-medium">{fact.label}</span>
                    <span className="block text-[13px] text-neutral-500">{fact.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
