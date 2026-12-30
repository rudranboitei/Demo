"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { projectsSection, type Project } from "@/data/projects";
import { Card } from "./card";

const { labels, githubLogo } = projectsSection;

export function ProjectDetails({ project, factsId }: { project: Project; factsId: string }) {
  const action = "flex flex-1 rounded-full p-3.75 text-[15px]";
  return (
    <>
      <Card order={5} title={labels.problem} className="bg-amber-200">
        <p className="text-[15px] leading-[1.35]">{project.problem}</p>
      </Card>
      <Card order={6} title={labels.solution} className="bg-zinc-900 text-white">
        <p className="text-[15px] leading-[1.35]">{project.solution}</p>
      </Card>

      <Card order={7} id={factsId} title={labels.facts} className="col-span-full">
        <ul>
          {project.facts.map((fact) => (
            <li key={fact.name} className="flex items-center gap-3 py-1.75">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-zinc-100">
                {fact.logo ? <Image src={fact.logo} alt="" width={24} height={24} /> : <Icon name="layers" className="size-5" />}
              </span>
              <span>
                <b className="block text-[14px] font-semibold">{fact.name}</b>
                <small className="block text-[12px] text-zinc-500">{fact.value}</small>
              </span>
            </li>
          ))}
        </ul>
      </Card>

      {project.stack && (
        <Card order={8} title={project.stack.label} className="col-span-full">
          <ul className="flex flex-wrap gap-2">
            {project.stack.items.map((item) => (
              <li key={item.name} className="flex items-center gap-1.5 rounded-full bg-zinc-100 py-2 pr-3.25 pl-2.5 text-[13px]">
                <Image src={item.logo} alt="" width={18} height={18} className="size-4.5 object-contain" />
                {item.name}
              </li>
            ))}
          </ul>
        </Card>
      )}

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }} className="col-span-full flex gap-2">
        <ButtonLink href={project.url} className={`${action} bg-zinc-900 text-white`}>
          <Icon name="external" className="size-5" />
          {labels.visit}
        </ButtonLink>
        {project.code && (
          <ButtonLink href={project.code} className={`${action} bg-white`}>
            <Image src={githubLogo} alt="" width={18} height={18} />
            {labels.code}
          </ButtonLink>
        )}
      </motion.div>
    </>
  );
}
