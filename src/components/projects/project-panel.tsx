"use client";

import { useRef, useState } from "react";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/icon";
import { projectsSection, type Project } from "@/data/projects";
import { tick } from "@/hooks/tick";
import { BuiltChecklist } from "./built-checklist";
import { ProjectPreview } from "./previews";
import { ProjectDetails } from "./project-details";
import { ProjectSummary } from "./project-summary";

/** The scrolling board inside an opened folder. */
export function ProjectPanel({ project }: { project: Project }) {
  const board = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<string[]>([projectsSection.tabs[0].id]);
  const ids = { built: `${project.id}-built`, details: `${project.id}-details` };

  const jump = (value: string[]) => {
    const next = value[0];
    if (!next) return;
    tick();
    setTab(value);
    const target = next === "overview" ? null : document.getElementById(ids[next as keyof typeof ids]);
    board.current?.scrollTo({ top: target ? target.offsetTop - 64 : 0, behavior: "smooth" });
  };

  return (
    <div
      ref={board}
      className="relative grid min-h-0 w-[min(440px,100%)] flex-1 auto-rows-max grid-cols-2 gap-2.5 overflow-y-auto overscroll-contain rounded-[36px] bg-zinc-100 p-2.5 text-left text-zinc-900 [scrollbar-width:none]"
    >
      <ToggleGroup value={tab} onValueChange={jump} className="sticky -top-2.5 z-10 col-span-full flex gap-1.5 bg-zinc-100 py-1">
        {projectsSection.tabs.map((item) => (
          <Toggle
            key={item.id}
            value={item.id}
            render={(props, state) => (
              <Button
                {...props}
                className={cn(
                  "flex-1 gap-1.5 rounded-full border-[1.5px] border-zinc-200 bg-zinc-50 px-1.5 py-2.5 text-[14px] font-medium",
                  state.pressed && "border-neutral-800 bg-neutral-800 text-white",
                )}
              >
                <Icon name={item.icon} className={cn("size-5", !state.pressed && "text-zinc-400")} />
                {item.label}
              </Button>
            )}
          />
        ))}
      </ToggleGroup>
      <ProjectSummary project={project} />
      <BuiltChecklist items={project.built} id={ids.built} />
      <ProjectPreview preview={project.preview} />
      <ProjectDetails project={project} factsId={ids.details} />
    </div>
  );
}
