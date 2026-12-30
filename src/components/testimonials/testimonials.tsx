"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, useInView, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials, testimonialsSection } from "@/data/testimonials";
import { useMediaQuery } from "@/hooks/use-media-query";
import { tick } from "@/hooks/tick";
import { TestimonialCard, type Slot } from "./testimonial-card";

export function Testimonials() {
  const stack = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const visible = useInView(stack, { amount: 0.4 });
  const still = useReducedMotion();
  const height = useMediaQuery("(min-width: 700px)") ? 240 : 264;

  // `step` restarts the timer, so a tap gets a full interval before the next move.
  useEffect(() => {
    if (!visible || still) return;
    const timer = setTimeout(() => setStep((n) => n + 1), testimonialsSection.intervalMs);
    return () => clearTimeout(timer);
  }, [visible, still, step]);

  return (
    <MotionConfig reducedMotion="user">
      <section aria-label="Testimonials" className="px-5 py-16 text-center">
        <SectionHeading {...testimonialsSection} />
        <div ref={stack}>
          <Button
            nativeButton={false}
            render={<div />}
            aria-label={testimonialsSection.nextLabel}
            onClick={() => {
              tick();
              setStep((n) => n + 1);
            }}
            className="relative mx-auto block w-full max-w-140 text-left"
            style={{ height: height + 148 }}
          >
            {testimonials.map((item, i) => (
              <TestimonialCard key={item.name} item={item} slot={((i + step + 1) % testimonials.length) as Slot} height={height} moved={step > 0} />
            ))}
          </Button>
        </div>
      </section>
    </MotionConfig>
  );
}
