"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, MotionConfig, motion, useInView } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { SectionHeading } from "@/components/ui/section-heading";
import { experienceSection, roles } from "@/data/experience";
import { tick } from "@/hooks/tick";

/** Months since November 2025, counting both ends. */
const running = () => (new Date().getFullYear() - 2025) * 12 + new Date().getMonth() - 9;
const subscribe = () => () => {};
const duration = (months: number) => [months >= 12 && `${Math.floor(months / 12)} yr`, months % 12 && `${months % 12} mo`].filter(Boolean).join(" ");
const torn = `polygon(0 0,100% 0,${Array.from({ length: 29 }, (_, i) => `${100 - (i * 100) / 28}% ${i % 2 ? "100%" : "calc(100% - 9px)"}`).join(",")})`;
const rule = "mt-4 border-t border-dashed border-neutral-300 pt-4";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.15 });
  const now = useSyncExternalStore(subscribe, running, () => 14);
  const [current, setCurrent] = useState(0);
  const role = roles[current];
  const months = [now, 36];

  return (
    <MotionConfig reducedMotion="user">
      <section id="experience" aria-label="Experience" className="px-5 py-8 text-center">
        <div ref={ref} className="mx-auto grid max-w-100 md:max-w-220 md:grid-cols-2 md:items-start md:gap-12">
          <div className="md:sticky md:top-24">
          <SectionHeading {...experienceSection} hint="Each key is as wide as the time I spent there. Tap one to print it." />
          {/* Oldest on the left. */}
          <div className="flex gap-1.5">
            {[1, 0].map((i) => (
              <Button
                key={i}
                aria-pressed={current === i}
                onClick={() => {
                  tick();
                  setCurrent(i);
                }}
                style={{ flexGrow: months[i] }}
                className={cn("h-11 min-w-28 basis-0 rounded-xl border-b-4 border-black/20 text-[12px] font-medium text-white transition-all active:translate-y-1 active:border-b-0", roles[i].mark, current !== i && "opacity-45 hover:opacity-75")}
              >
                {i ? "Typof" : "Self-employed"}
              </Button>
            ))}
          </div>

          </div>

          <div>
          {/* Printer */}
          <div className="relative z-10 mt-5 md:mt-0 flex h-16 items-center justify-between rounded-3xl bg-linear-to-b from-neutral-800 to-black px-5 shadow-xl shadow-black/30">
            <motion.span key={current} animate={{ opacity: [1, 0.2, 1, 0.2, 1] }} transition={{ duration: 0.9 }} className={cn("size-2.5 rounded-full", role.mark)} />
            <span className="h-1.5 w-3/4 rounded-full bg-neutral-600 shadow-inner" />
            <span className="size-2.5 rounded-full bg-neutral-700" />
          </div>

          <div aria-live="polite" className={cn("relative -mt-5 overflow-hidden px-4 pb-4 drop-shadow-xl sm:px-8", !seen && "min-h-96")}>
            <AnimatePresence mode="popLayout">
              {seen && (
                <motion.div
                  key={role.company}
                  initial={{ y: "-100%" }}
                  animate={{ y: 0, transition: { duration: 1.2, ease: (t: number) => Math.ceil(t * 20) / 20 } }}
                  exit={{ y: 60, rotate: 6, opacity: 0, transition: { duration: 0.25 } }}
                  style={{ clipPath: torn }}
                  className="bg-neutral-50 px-5 pt-9 pb-9 text-left text-[13px]"
                >
                  <h3 className="text-center text-[22px] font-medium tracking-[-0.02em]">{role.company}</h3>
                  <p className="mt-1 text-center">{role.title}</p>
                  <p className="text-center text-[12px] text-neutral-500">{role.period}, {role.place}</p>

                  <dl className={cn(rule, "space-y-2")}>
                    {role.stats.map((stat) => (
                      <div key={stat.label} className="flex items-end gap-2">
                        <dt>{stat.label}</dt>
                        <span aria-hidden="true" className="min-w-4 flex-1 border-b-2 border-dotted border-neutral-300" />
                        <dd className="font-medium whitespace-nowrap tabular-nums">
                          {"before" in stat && stat.before}
                          {stat.to}
                          {stat.after}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <ul className={cn(rule, "list-disc space-y-1.5 pl-4 leading-relaxed text-neutral-600")}>
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[12px] text-neutral-500">{role.stack.join(", ")}</p>

                  <p className={cn(rule, "flex justify-between text-[18px] font-medium")}>
                    <span>Time here</span>
                    <span>{duration(months[current])}</span>
                  </p>
                  <div aria-hidden="true" className="mt-4 flex h-9 justify-center gap-[2px]">
                    {Array.from({ length: 40 }, (_, i) => (
                      <span key={i} className="bg-black" style={{ width: 1 + (role.company.charCodeAt(i % role.company.length) % 3) }} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
