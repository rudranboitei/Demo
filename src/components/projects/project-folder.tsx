"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { projectsSection, type Project } from "@/data/projects";
import { tick } from "@/hooks/tick";
import { FolderArt } from "./folder-art";
import { ProjectPanel } from "./project-panel";

const flight = { layout: { duration: 0.42, ease: [0.3, 1.2, 0.4, 1] as const } };

/** A folder on the page; opening it flies the folder to the top of a full-screen panel. */
export function ProjectFolder({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const layoutId = `folder-${project.id}`;
  const change = (next: boolean) => {
    tick();
    setOpen(next);
  };

  return (
    <Dialog.Root open={open} onOpenChange={change}>
      <Dialog.Trigger
        render={<Button className="flex w-full min-w-0 flex-col items-stretch gap-0 rounded-[22px] px-1 pt-2.5 pb-3.5 hover:bg-zinc-500/10 focus-visible:bg-zinc-500/10" />}
      >
        <motion.span initial="rest" animate="rest" whileHover="hover" whileTap={{ scale: 0.95 }} className="block">
          <span className="block aspect-220/176">
            {!open && (
              <motion.span layoutId={layoutId} transition={flight} className="block">
                <FolderArt art={project.folder} delay={-1.05 * index} />
              </motion.span>
            )}
          </span>
          <span className="mt-1.5 block text-[16px] font-medium">{project.name}</span>
          <span className="mt-[3px] block text-[12px] leading-[1.35] text-neutral-500">{project.caption}</span>
        </motion.span>
      </Dialog.Trigger>

      <AnimatePresence>
        {open && (
          <Dialog.Portal keepMounted>
            <Dialog.Backdrop
              render={<motion.div className="fixed inset-0 z-40 bg-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />}
            />
            <Dialog.Popup
              className="fixed inset-0 z-50 flex flex-col items-center gap-2 p-2.5 outline-none"
              onClick={(event) => event.target === event.currentTarget && change(false)}
            >
              <Dialog.Title className="sr-only">{project.name}</Dialog.Title>
              <Dialog.Close render={<Button aria-label={projectsSection.labels.close} className="w-23 shrink-0" />}>
                <motion.span layoutId={layoutId} transition={flight} className="block w-full">
                  <FolderArt art={project.folder} />
                </motion.span>
              </Dialog.Close>
              <motion.div
                className="flex min-h-0 w-full flex-1 flex-col items-center"
                exit={{ opacity: 0, y: -30, scale: 0.9, transition: { duration: 0.22, ease: "easeIn" } }}
              >
                <ProjectPanel project={project} />
              </motion.div>
            </Dialog.Popup>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
