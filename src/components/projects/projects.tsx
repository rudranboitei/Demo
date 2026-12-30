"use client";

import { MotionConfig } from "motion/react";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects, projectsSection } from "@/data/projects";
import { ProjectFolder } from "./project-folder";

export function Projects() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="projects" className="px-5 pt-14 pb-16 text-center">
        <SectionHeading accent={projectsSection.accent} title={projectsSection.title} hint={projectsSection.hint} className="mb-6" />
        <div className="mx-auto grid max-w-262 grid-cols-2 gap-3.5 min-[701px]:grid-cols-4">
          {projects.map((project, index) => (
            <ProjectFolder key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
