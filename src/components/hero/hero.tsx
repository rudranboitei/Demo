"use client";

import { MotionConfig } from "motion/react";
import { hero } from "@/data/hero";
import { AskAiDialog } from "./ask-ai-dialog";
import { FindMeDialog } from "./find-me-dialog";
import { HeroAvatar } from "./hero-avatar";
import { HeroTitle } from "./hero-title";
import { ResumeDialog } from "./resume-dialog";

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="px-5 pt-16 text-center min-[701px]:pt-20">
        <div className="mx-auto max-w-170">
          <HeroAvatar />
          <p className="mt-5 text-[18px] leading-5.6 lg:leading-7">{hero.greeting}</p>
          <HeroTitle />
          <p className="mt-6 text-[18px] leading-5.6 lg:leading-7">{hero.lede}</p>
          <p className="mx-auto mt-4.5 max-w-165 text-base/[1.55] text-neutral-500">{hero.bio}</p>
          <div className="mt-7.5 flex justify-center gap-3">
            <FindMeDialog />
            <ResumeDialog />
          </div>
          <AskAiDialog />
        </div>
      </section>
    </MotionConfig>
  );
}
