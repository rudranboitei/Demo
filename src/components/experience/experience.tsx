"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, MotionConfig, motion, useInView } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { SectionHeading } from "@/components/ui/section-heading";
import { resume } from "@/data/hero";
import { tick } from "@/hooks/tick";

const heading = { accent: "E", title: "xperience", hint: "Each block is as wide as the time I spent there. Tap one to print it." };

/** Same order as `resume.jobs`, newest first. `months: 0` means still running. */
const spans = [
  { months: 0, bar: "bg-orange-400", length: "Ongoing" },
  { months: 2, bar: "bg-green-500", length: "2 months" },
  { months: 36, bar: "bg-indigo-400", length: "3 years" },
];
/** Months since November 2025, counting both ends. */
const running = () => (new Date().getFullYear() - 2025) * 12 + new Date().getMonth() - 9;
const subscribe = () => () => {};
const torn = `polygon(0 0,100% 0,${Array.from({ length: 29 }, (_, i) => `${100 - (i * 100) / 28}% ${i % 2 ? "100%" : "calc(100% - 9px)"}`).join(",")})`;

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const now = useSyncExternalStore(subscribe, running, () => 14);
  const [current, setCurrent] = useState(0);
  const job = resume.jobs[current];

  return (
    <MotionConfig reducedMotion="user">
      <section id="experience" aria-label="Experience" className="px-5 py-16 text-center">
        <SectionHeading {...heading} />
        <div ref={ref} className="mx-auto max-w-100">
          {/* Oldest on the left. */}
          <div className="flex h-12 gap-1">
            {[2, 1, 0].map((i) => (
              <Button
                key={i}
                aria-label={resume.jobs[i].company}
                aria-pressed={current === i}
                onClick={() => {
                  tick();
                  setCurrent(i);
                }}
                style={{ flexGrow: spans[i].months || now }}
                className={cn("min-w-8 basis-0 rounded-xl border-b-4 border-black/20 transition-all active:translate-y-1 active:border-b-0", spans[i].bar, current !== i && "opacity-35 hover:opacity-70")}
              />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[12px] text-neutral-400">
            <span>Nov 2022</span>
            <span>Today</span>
          </div>

          {/* Printer */}
          <div className="relative z-10 mt-5 flex h-16 items-center justify-between rounded-3xl bg-linear-to-b from-neutral-800 to-black px-5 shadow-xl shadow-black/30">
            <motion.span key={current} animate={{ opacity: [1, 0.2, 1, 0.2, 1] }} transition={{ duration: 0.9 }} className={cn("size-2.5 rounded-full", spans[current].bar)} />
            <span className="h-1.5 w-60 rounded-full bg-neutral-600 shadow-inner" />
            <span className="size-2.5 rounded-full bg-neutral-700" />
          </div>

          <div aria-live="polite" className="-mt-5 h-92 overflow-hidden px-8 drop-shadow-xl">
            <AnimatePresence mode="wait">
              {seen && (
                <motion.div
                  key={current}
                  initial={{ y: "-100%" }}
                  animate={{ y: 0, transition: { duration: 0.9, ease: (t: number) => Math.ceil(t * 16) / 16 } }}
                  exit={{ y: 60, rotate: 7, opacity: 0, transition: { duration: 0.25 } }}
                  style={{ clipPath: torn }}
                  className="bg-neutral-50 px-6 pt-9 pb-8 text-left"
                >
                  <h3 className="text-center text-[22px] font-medium tracking-[-0.02em]">{job.company}</h3>
                  <dl className="mt-4 space-y-2 border-y border-dashed border-neutral-300 py-4 text-[13px]">
                    {[["When", job.period], ["Time there", spans[current].length]].map(([term, value]) => (
                      <div key={term} className="flex justify-between gap-3">
                        <dt className="text-neutral-500">{term}</dt>
                        <dd className="font-medium tabular-nums">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 text-[12px] leading-relaxed text-neutral-500">Tools I use: {resume.skills.replaceAll(" · ", ", ")}</p>
                  <div aria-hidden="true" className="mt-4 flex h-9 justify-center gap-[2px]">
                    {Array.from({ length: 42 }, (_, i) => (
                      <span key={i} className="bg-black" style={{ width: 1 + (job.company.charCodeAt(i % job.company.length) % 3) }} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
