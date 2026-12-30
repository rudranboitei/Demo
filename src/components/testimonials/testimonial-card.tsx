"use client";

import { motion, type Transition } from "motion/react";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/components/ui/cn";
import type { Testimonial } from "@/data/testimonials";

/** 0 is the top pill, 1 the open card, 2 the bottom pill. */
export type Slot = 0 | 1 | 2;

const glide: Transition = { duration: 0.85, ease: [0.32, 0.72, 0, 1] };

function position(slot: Slot, height: number, wrapped: boolean) {
  if (slot === 1) return { top: 74, height, y: 0, scale: 1, opacity: 1, borderRadius: 28, filter: "blur(0px)" };
  if (slot === 2) return { top: height + 84, height: 64, y: 0, scale: 0.92, opacity: 1, borderRadius: 32, filter: "blur(0px)" };
  const top = { top: 0, height: 64, borderRadius: 32 };
  // A card leaving the bottom reappears above the stack instead of sliding back up.
  return wrapped
    ? { ...top, y: [-44, 0], scale: [0.88, 0.92], opacity: [0, 1], filter: ["blur(6px)", "blur(0px)"] }
    : { ...top, y: 0, scale: 0.92, opacity: 1, filter: "blur(0px)" };
}

export function TestimonialCard({ item, slot, height, moved }: { item: Testimonial; slot: Slot; height: number; moved: boolean }) {
  const active = slot === 1;
  const wrapped = moved && slot === 0;
  const jump = { duration: 0 };

  return (
    <motion.article
      aria-hidden={!active}
      initial={false}
      animate={position(slot, height, wrapped)}
      transition={wrapped ? { ...glide, top: jump, height: jump } : glide}
      className="absolute inset-x-0 overflow-hidden border border-neutral-200 bg-neutral-100"
    >
      <motion.div
        initial={false}
        animate={{ padding: active ? "22px 24px 8px 24px" : "10px 18px 10px 12px" }}
        transition={wrapped ? jump : glide}
        className="flex items-center gap-3"
      >
        <motion.span initial={false} animate={{ width: active ? 60 : 42, height: active ? 60 : 42 }} transition={wrapped ? jump : glide} className="shrink-0">
          <Avatar image={item.avatar} fallback={item.fallback} alt="Illustrated placeholder avatar" className="size-full" />
        </motion.span>
        <span className={cn("min-w-0 font-medium leading-[1.3]", active ? "text-[17px]" : "text-[15px]")}>
          {item.name}
          <small className={cn("block font-normal text-neutral-500", active ? "text-[14px]" : "text-[12px]")}>{item.role}</small>
        </span>
        <span className={cn("ml-auto text-right text-[12px] text-neutral-500 min-[700px]:text-[14px]", active && "max-[420px]:hidden")}>{item.tag}</span>
      </motion.div>

      <motion.div
        initial={false}
        animate={{ opacity: active ? 1 : 0 }}
        transition={active ? jump : { duration: 0.35, delay: 0.45 }}
        className="px-6 pt-1.5 pb-6"
      >
        <motion.blockquote
          initial={false}
          animate={{ opacity: active ? 1 : 0, y: active ? 0 : 14, clipPath: active ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
          transition={
            active
              ? {
                  opacity: { duration: 0.4, delay: 0.4 },
                  y: { duration: 0.8, delay: 0.4, ease: glide.ease },
                  clipPath: { duration: 1.1, delay: 0.45, ease: [0.45, 0, 0.2, 1] },
                }
              : { opacity: { duration: 0.3, delay: 0.5 }, y: { duration: 0, delay: 0.9 }, clipPath: { duration: 0, delay: 0.9 } }
          }
          className="max-w-[34em] text-[clamp(16px,4.2vw,19px)] leading-[1.6] tracking-[-0.01em]"
        >
          {item.quote}
        </motion.blockquote>
      </motion.div>
    </motion.article>
  );
}
