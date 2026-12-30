"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { AnimatedDialog } from "@/components/ui/animated-dialog";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { DialogCloseButton } from "@/components/ui/dialog-close";
import { hero, profile, resume } from "@/data/hero";
import { tick } from "@/hooks/tick";

const tile = "absolute rounded-[28px] border-5 border-white bg-white object-cover shadow-xl shadow-black/25";

export function ResumeDialog() {
  const [open, setOpen] = useState(false);
  const change = (next: boolean) => {
    tick();
    setOpen(next);
  };

  return (
    <AnimatedDialog
      open={open}
      onOpenChange={change}
      title={resume.chip}
      slideOnMobile
      trigger={<Button variant="soft">{hero.resumeLabel}</Button>}
      className="max-h-[calc(100dvh-1.5rem)] w-[min(380px,calc(100%-24px))] overflow-y-auto rounded-[44px] bg-zinc-200 px-2 pt-2 text-center"
    >
      <DialogCloseButton className="top-5 right-5" />

      <div className="relative overflow-hidden rounded-[38px] bg-white shadow-xl shadow-black/20">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-42.5 bg-linear-to-b from-indigo-800 to-red-700" />

        <div className="relative z-10 h-37.5">
          <Image src={profile.idCard} alt="Rudra’s ID card" sizes="116px" className={cn(tile, "top-7 left-[calc(50%-12px)] h-37.5 w-29 -rotate-10 p-2")} />
          <Image src={profile.avatar} alt="Rudra" sizes="116px" className={cn(tile, "top-13 left-[calc(50%-100px)] size-29 rotate-9 p-4.5 sm:p-6")} />
        </div>

        <div className="relative -mt-7.5 rounded-t-[38px] bg-white px-5 pt-22 pb-4.5">
          <span className="inline-block rounded-full bg-neutral-100 px-3.5 py-[5px] text-[13px] text-neutral-500">{resume.chip}</span>
          <h2 className="mt-3 mb-1 text-[22px] font-semibold tracking-[-0.02em]">{profile.name}</h2>
          <p className="text-[13px] leading-[1.55] text-neutral-500">
            {resume.role}
            <br />
            {resume.summary}
          </p>

          <ul className="my-3.5 text-left text-[13px]">
            {resume.jobs.map((job, i) => (
              <motion.li
                key={job.company}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.05, duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                className="flex justify-between gap-2.5 border-b border-neutral-200 px-0.5 py-2.25"
              >
                <span className="font-medium">{job.company}</span>
                <span className="text-[11px] text-neutral-500">{job.period}</span>
              </motion.li>
            ))}
          </ul>

          <p className="mb-3.5 text-[13px] leading-[1.55] text-neutral-500">{resume.skills}</p>
          <ButtonLink href={resume.download.href} className="flex rounded-full border border-neutral-800 bg-black p-3.75 text-white shadow-xl shadow-black/30">
            {resume.download.label}
          </ButtonLink>
        </div>
      </div>

      <ButtonLink href={resume.hire.href} className="flex p-4.5 font-medium text-indigo-900">
        {resume.hire.label}
      </ButtonLink>
    </AnimatedDialog>
  );
}
