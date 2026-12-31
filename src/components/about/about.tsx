"use client";

import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutSection, pages } from "@/data/about";
import { tick } from "@/hooks/tick";
import { odia } from "@/fonts";

/** Konark wheel, pressed in foil on the cover. */
function Wheel() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="size-32 fill-none stroke-current transition-transform duration-700 group-hover:rotate-45">
      <circle cx="50" cy="50" r="47" strokeWidth="3" />
      <circle cx="50" cy="50" r="39" strokeWidth="1" />
      <circle cx="50" cy="50" r="10" strokeWidth="3" />
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 22.5} 50 50)`}>
          <path d="M50 40V11" strokeWidth={i % 2 ? 1 : 3} />
          {i % 2 === 0 && <circle cx="50" cy="24" r="3.5" strokeWidth="1.5" />}
        </g>
      ))}
    </svg>
  );
}

export function About() {
  /** 0 is the closed cover. */
  const [open, setOpen] = useState(0);
  const go = (next: number) => {
    tick();
    setOpen(next % (pages.length + 1));
  };
  const leaf = "absolute inset-0 origin-left rounded-r-3xl rounded-l-md [backface-visibility:hidden]";
  const turn = (i: number) => ({
    initial: false,
    animate: { rotateY: i < open ? -120 : 0, opacity: i < open ? 0 : 1 },
    transition: { duration: 0.7, ease: [0.3, 0.7, 0.2, 1] as const },
    style: { zIndex: pages.length - i },
  });

  return (
    <MotionConfig reducedMotion="user">
      <section id="about" aria-label="About me" className="overflow-x-clip px-5 py-16 text-center">
        <SectionHeading {...aboutSection} />

        <Button
          nativeButton={false}
          render={<div />}
          aria-label="Turn the page"
          onClick={() => go(open + 1)}
          className="group relative mx-auto block h-100 w-full max-w-75 text-center [perspective:1400px] active:scale-[0.99]"
        >
          {/* Page edges under the book. */}
          <span className="absolute inset-0 translate-x-2 translate-y-2 rounded-r-3xl rounded-l-md bg-neutral-900" />
          <span className="absolute inset-0 translate-x-1 translate-y-1 rounded-r-3xl rounded-l-md border border-neutral-200 bg-neutral-100" />

          <motion.div {...turn(0)} className={cn(leaf, "flex flex-col items-center justify-between bg-linear-to-br from-neutral-800 to-black py-9 text-amber-200 shadow-2xl shadow-black/30")}>
            <span className={cn(odia.className, "text-[28px] font-bold")}>ଓଡ଼ିଶା</span>
            <Wheel />
            <span className="text-[20px] font-medium">Rudran Boitei</span>
          </motion.div>

          {pages.map((page, i) => (
            <motion.div key={page.tab} {...turn(i + 1)} aria-hidden={open !== i + 1} className={cn(leaf, "flex flex-col items-center border border-neutral-200 bg-white p-6 shadow-lg shadow-black/10")}>
              <span className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-linear-to-r from-black/10 to-transparent" />
              <span className="self-end text-[12px] text-neutral-400 tabular-nums">{i + 1} of {pages.length}</span>
              <motion.svg
                viewBox="0 0 120 120"
                aria-hidden="true"
                initial={false}
                animate={open === i + 1 ? { scale: 1, opacity: 1, rotate: -12 } : { scale: 1.9, opacity: 0, rotate: 24 }}
                transition={open === i + 1 ? { delay: 0.4, type: "spring", stiffness: 420, damping: 20 } : { duration: 0.1 }}
                className={cn("mt-3 size-44 fill-current", page.ink)}
              >
                <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <circle cx="60" cy="60" r="38" fill="none" stroke="currentColor" strokeDasharray="3 3" />
                <path id={`seal-${i}`} d="M60 13a47 47 0 1 1-.1 0" fill="none" />
                <text fontSize="10" fontWeight="500">
                  <textPath href={`#seal-${i}`} textLength="290">{page.seal}</textPath>
                </text>
                <g transform="translate(38 38)">
                  <Icon name={page.icon} className="size-11" />
                </g>
              </motion.svg>
              <h3 className="mt-6 text-[24px] font-medium tracking-[-0.02em]">{page.title}</h3>
              <p className="mt-2 text-[14px] leading-normal text-balance text-neutral-500">{page.text}</p>
            </motion.div>
          ))}
        </Button>

        <p aria-live="polite" className="sr-only">{open ? `${pages[open - 1].title}. ${pages[open - 1].text}` : ""}</p>

        <div className="mt-7 flex flex-wrap justify-center gap-1.5">
          {pages.map((page, i) => (
            <Button key={page.tab} variant="pill" aria-pressed={open === i + 1} onClick={() => go(i + 1)} className={cn("px-3.5 active:scale-95", open === i + 1 && "bg-black text-white")}>
              {page.tab}
            </Button>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
