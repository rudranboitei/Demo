"use client";

import { useEffect, useRef } from "react";
import { MotionConfig, motion, useInView } from "motion/react";
import { Button } from "@/components/ui/button";
import { voice } from "@/data/hire";
import { useVoice } from "@/hooks/use-voice";
import { Equalizer } from "./equalizer";

/** Short double pulse so the section is noticed on phones that support haptics. */
const hapticPattern = [90, 70, 180];

export function Hire() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.6 });
  const { status, active, time, frame, play, stop } = useVoice(voice.src, voice.durationSeconds);

  // Play on scrolling into view, stop on scrolling away.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!visible) return stop();
      play();
      try {
        navigator.vibrate?.(hapticPattern);
      } catch {}
    });
    return () => clearTimeout(timer);
  }, [visible, play, stop]);

  return (
    <MotionConfig reducedMotion="user">
      <section id="hire" aria-label="Hire me" className="px-4 py-16">
        <div ref={ref} className="mx-auto grid w-full max-w-136 justify-items-center gap-5.5">
          <Equalizer tracks={voice.bars} active={active} frame={frame} />
          <p className="min-h-[3em] max-w-[22ch] text-center text-[20px] leading-normal">
            {voice.words.map((word, i) => {
              const shown = status !== "idle" && time >= word.at;
              return (
                <motion.span key={i} initial={false} animate={{ opacity: shown ? 1 : 0, filter: shown ? "blur(0px)" : "blur(6px)" }} transition={{ duration: 0.4 }}>
                  {word.text}{" "}
                </motion.span>
              );
            })}
          </p>
          <Button
            onClick={() => (status === "playing" ? stop() : play())}
            className="h-10 rounded-full border-2 border-orange-400 px-4 text-[13px] text-amber-600"
          >
            {voice.labels[status]}
          </Button>
        </div>
      </section>
    </MotionConfig>
  );
}
