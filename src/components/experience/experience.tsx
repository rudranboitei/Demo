"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, animate, motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { SectionHeading } from "@/components/ui/section-heading";
import { experienceSection, roles } from "@/data/experience";
import { tick } from "@/hooks/tick";

/** Counts up the first time it is seen. */
function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();
  useEffect(() => {
    if (!seen || still) return;
    const run = animate(0, to, { duration: 1.1, ease: "easeOut", onUpdate: (v) => ref.current && (ref.current.textContent = String(Math.round(v))) });
    return () => run.stop();
  }, [seen, still, to]);
  return <span ref={ref}>{to}</span>;
}

export function Experience() {
  const rail = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: rail, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [open, setOpen] = useState(roles[0].company);

  return (
    <MotionConfig reducedMotion="user">
      <section id="experience" aria-label="Experience" className="px-5 py-16 text-center">
        <SectionHeading {...experienceSection} />
        <ol ref={rail} className="relative mx-auto mt-8 max-w-160 space-y-6 pl-7 text-left">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-1.5 w-0.5 bg-neutral-200" />
          <motion.span aria-hidden="true" style={{ scaleY: fill }} className="absolute top-2 bottom-2 left-1.5 w-0.5 origin-top bg-black" />

          {roles.map((role) => {
            const on = open === role.company;
            return (
              <li key={role.company} className="relative">
                <motion.span aria-hidden="true" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} className={cn("absolute top-7 -left-7 size-3.5 rounded-full ring-4 ring-white", role.mark)} />
                <div className={cn("rounded-3xl border border-neutral-200 p-5 transition-shadow duration-300", on && "shadow-xl shadow-black/10")}>
                  <Button
                    aria-expanded={on}
                    onClick={() => {
                      tick();
                      setOpen(on ? "" : role.company);
                    }}
                    className="flex w-full items-start justify-between gap-3 text-left"
                  >
                    <span>
                      <span className="block text-[21px] font-medium tracking-[-0.02em]">{role.company}</span>
                      <span className="block text-[14px]">{role.title}</span>
                      <span className="mt-1 block text-[12px] text-neutral-500">{role.period}, {role.place}</span>
                    </span>
                    <motion.span aria-hidden="true" animate={{ rotate: on ? 45 : 0 }} className="grid size-8 shrink-0 place-items-center rounded-full bg-neutral-100 text-[18px]">+</motion.span>
                  </Button>

                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-neutral-200 pt-4">
                    {role.stats.map((stat) => (
                      <div key={stat.label} className="flex flex-col">
                        <dt className="order-2 text-[12px] leading-snug text-neutral-500">{stat.label}</dt>
                        <dd className="text-[26px] font-medium tracking-[-0.03em] tabular-nums">
                          {"before" in stat && stat.before}
                          <Count to={stat.to} />
                          {stat.after}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: "easeInOut" }} className="overflow-hidden">
                        <ul className="mt-4 list-disc space-y-2 pl-4 text-[14px] leading-relaxed marker:text-neutral-400">
                          {role.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                        <ul aria-label="Tools" className="mt-4 flex flex-wrap gap-1.5">
                          {role.stack.map((tool, i) => (
                            <motion.li key={tool} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.04 }} className="rounded-full bg-neutral-100 px-2.5 py-1 text-[12px]">
                              {tool}
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </MotionConfig>
  );
}
