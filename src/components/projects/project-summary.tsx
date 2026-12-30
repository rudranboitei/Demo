"use client";

import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/ui/icon";
import type { Project } from "@/data/projects";
import { Card } from "./card";
import { FolderArt } from "./folder-art";

export function ProjectSummary({ project }: { project: Project }) {
  const still = useReducedMotion();
  return (
    <>
      <Card
        order={1}
        title={project.name}
        aside={
          <motion.span
            animate={still ? undefined : { scale: [1, 1.2, 1, 1.2, 1] }}
            transition={{ duration: 1.2, times: [0, 0.15, 0.3, 0.45, 1], repeat: Infinity }}
          >
            <Icon name="heart" className="size-7 text-rose-500" />
          </motion.span>
        }
      >
        <p className="text-[34px] leading-[1.1] font-bold tracking-[-0.04em]">{project.stat.value}</p>
        <p className="min-h-[2.6em] text-[12px] text-zinc-500">{project.stat.label}</p>
        <svg viewBox="0 0 150 40" aria-hidden="true" className="mt-1.5 block w-full fill-none stroke-red-400 stroke-2">
          <motion.path
            pathLength={100}
            strokeDasharray="60 40"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={still ? undefined : { strokeDashoffset: [0, -100] }}
            transition={{ duration: 2.4, ease: "linear", repeat: Infinity }}
            d="M0 24H24L30 18 36 28 42 4 48 34 54 24H80L86 14 92 20 98 16 106 24H120L126 8 133 28 138 24H150"
          />
        </svg>
      </Card>
      <Card order={2} className="grid place-items-center p-2">
        <FolderArt art={project.folder} duration={3.2} />
      </Card>
    </>
  );
}
