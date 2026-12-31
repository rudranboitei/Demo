"use client";

import { useRef } from "react";
import { MotionConfig, motion } from "motion/react";
import { AccentLetter } from "@/components/ui/accent-letter";
import { Button, ButtonLink } from "@/components/ui/button";
import { footer } from "@/data/footer";
import { tick } from "@/hooks/tick";
import { Clock } from "./clock";
import { FallingCats } from "./falling-cats";

const heading = "mb-3 text-[13px] text-neutral-400";
const quiet = "text-[13px] text-neutral-500 transition-colors hover:text-black";

export function Footer() {
  const cats = useRef<{ reset: () => void }>(null);

  return (
    <MotionConfig reducedMotion="user">
      <footer className="border-t border-neutral-200 pt-14 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          className="mx-auto grid max-w-250 grid-cols-1 gap-10 px-5 md:grid-cols-[1.1fr_1.4fr_0.6fr]"
        >
          <div>
            <p className="text-[18px] font-medium">{footer.name}</p>
            <p className="mt-2 max-w-72 text-[14px] leading-relaxed text-neutral-500">{footer.about}</p>
            <ButtonLink href={`mailto:${footer.email}`} className="mt-4 text-[14px] underline decoration-neutral-300 underline-offset-4 hover:decoration-black">
              {footer.email}
            </ButtonLink>
            <p className="mt-3 text-[13px] text-neutral-400">
              <Clock timeZone={footer.timeZone} />
            </p>
          </div>

          <nav aria-label={footer.projectsTitle}>
            <h2 className={heading}>{footer.projectsTitle}</h2>
            <ul>
              {footer.projects.map((project) => (
                <li key={project.name} className="border-b border-neutral-100 last:border-0">
                  <ButtonLink href={project.href} className="group flex w-full items-center justify-between gap-3 py-2.5 text-left">
                    <span>
                      <span className="block text-[15px] font-medium">{project.name}</span>
                      <span className="block text-[13px] text-neutral-500">{project.about}</span>
                    </span>
                    <span aria-hidden="true" className="text-neutral-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-black">↗</span>
                  </ButtonLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={footer.socialsTitle}>
            <h2 className={heading}>{footer.socialsTitle}</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
              {footer.socials.map((social) => (
                <li key={social.name}>
                  <ButtonLink href={social.href} className="text-[15px] underline-offset-4 hover:underline">{social.name}</ButtonLink>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>

        <div className="relative mt-6">
          {/* The signature sits behind the pile. */}
          <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-8 text-center text-[clamp(88px,20vw,220px)] leading-none font-medium tracking-tighter select-none">
            <AccentLetter>{footer.wordmark.initial}</AccentLetter>
            {footer.wordmark.rest}
          </p>
          <FallingCats ref={cats} />
        </div>

        <div className="border-t border-neutral-200 pt-4">
          <div className="mx-auto flex max-w-250 items-center justify-between gap-3 px-5">
          <Button
            className={quiet}
            onClick={() => {
              tick();
              cats.current?.reset();
            }}
          >
            {footer.dropAgain}
          </Button>
          <Button className={quiet} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            {footer.toTop}
          </Button>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
