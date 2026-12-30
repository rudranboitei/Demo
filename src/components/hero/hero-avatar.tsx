"use client";

import { useState } from "react";
import { motion, useAnimate, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/components/ui/cn";
import { confettiColors, hero, profile } from "@/data/hero";
import { tick } from "@/hooks/tick";

const PARTICLES = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * Math.PI) / 6;
  const radius = 62 + (i % 2) * 20;
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, color: confettiColors[i % confettiColors.length] };
});

export function HeroAvatar() {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const [burst, setBurst] = useState(0);
  const reduced = useReducedMotion();

  const sayHi = () => {
    tick();
    if (reduced) return;
    setBurst((n) => n + 1);
    animate(
      scope.current,
      {
        y: [0, 0, -26, 0, 0],
        scaleX: [1, 1.15, 1.25, 1.1, 1],
        scaleY: [1, 0.82, 1.25, 0.9, 1],
        rotateY: [0, 0, 180, 360, 360],
      },
      { duration: 0.9, times: [0, 0.14, 0.45, 0.75, 1], ease: "easeInOut" },
    );
  };

  return (
    <Button onClick={sayHi} aria-label={hero.avatarLabel} className="relative mx-auto flex size-18 rounded-full">
      <span ref={scope} className="block size-full">
        <Avatar image={profile.avatar} alt={profile.name} className="size-full" />
      </span>
      {burst > 0 && (
        <span key={burst} aria-hidden="true" className="pointer-events-none absolute inset-0">
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-orange-400"
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 2.1, opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
          {PARTICLES.map(({ x, y, color }, i) => (
            <motion.span
              key={i}
              className={cn("absolute top-1/2 left-1/2 -m-1 size-2 rounded-full", color)}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{ x, y, scale: 0.2, opacity: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.15, 0.8, 0.3, 1] }}
            />
          ))}
        </span>
      )}
    </Button>
  );
}
