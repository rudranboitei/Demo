"use client";

import { useState } from "react";
import Image from "next/image";
import { Accordion } from "@base-ui/react/accordion";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { odiaIconPaths } from "@/data/odia-icons";
import type { Preview } from "@/data/projects";
import { tick } from "@/hooks/tick";
import { Card } from "./card";

function IconGrid() {
  return (
    <div className="grid grid-cols-4 gap-2">
      {odiaIconPaths.map((d) => (
        <span key={d} className="grid aspect-square place-items-center rounded-[18px] bg-zinc-100">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7.5 fill-none stroke-current stroke-2">
            <path d={d} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      ))}
    </div>
  );
}

function Questions({ items }: Extract<Preview, { type: "accordion" }>) {
  return (
    <Accordion.Root defaultValue={[items[0].question]} onValueChange={() => tick()}>
      {items.map(({ question, answer }) => (
        <Accordion.Item key={question} value={question} className="border-t border-zinc-200 py-2.5">
          <Accordion.Header>
            <Accordion.Trigger render={<Button className="group w-full justify-start gap-1.5 text-left text-[14px] font-medium" />}>
              <span aria-hidden="true" className="text-[9px] transition-transform group-data-panel-open:rotate-90">▶</span>
              {question}
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0">
            <p className="pt-1.5 text-[13px] text-zinc-500">{answer}</p>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

function Scan({ left, right }: Extract<Preview, { type: "scan" }>) {
  const still = useReducedMotion();
  const bar = "mt-2.5 block h-1.75 rounded-full bg-zinc-300";
  return (
    <>
      <div className="relative mx-auto w-[62%] rounded-[18px] bg-zinc-100 px-4 pt-3.5 pb-8.5">
        <span className="block size-10 rounded-[10px] bg-zinc-300" />
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={i % 2 ? `${bar} w-[68%]` : bar} />
        ))}
        <motion.span
          className="absolute -left-[10%] h-3.5 w-[120%] rounded-full bg-indigo-300/85"
          initial={{ top: "14px" }}
          animate={still ? undefined : { top: ["14px", "calc(100% - 28px)"] }}
          transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
        />
      </div>
      <div className="relative -mt-5.5 flex items-center justify-around rounded-full bg-white p-2.5 shadow-xl shadow-zinc-900/15">
        <Image src={left} alt="" width={26} height={26} />
        <span className="grid size-13 place-items-center rounded-full bg-indigo-400 text-white">
          <Icon name="download" className="size-7.5" />
        </span>
        <Image src={right} alt="" width={26} height={26} />
      </div>
    </>
  );
}

function Districts({ names, title }: Extract<Preview, { type: "districts" }>) {
  const [selected, setSelected] = useState([names[0]]);
  return (
    <ToggleGroup
      aria-label={title}
      value={selected}
      onValueChange={(value) => {
        if (!value.length) return;
        tick();
        setSelected(value);
      }}
      className="flex flex-wrap gap-2"
    >
      {names.map((name) => (
        <Toggle
          key={name}
          value={name}
          render={<Button className="rounded-full border-[1.5px] border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-[14px] data-pressed:border-neutral-800 data-pressed:bg-neutral-800 data-pressed:text-white" />}
        >
          {name}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

export function ProjectPreview({ preview }: { preview: Preview }) {
  return (
    <Card order={4} title={preview.title} className="col-span-full">
      {preview.type === "icons" && <IconGrid />}
      {preview.type === "accordion" && <Questions {...preview} />}
      {preview.type === "scan" && <Scan {...preview} />}
      {preview.type === "districts" && <Districts {...preview} />}
    </Card>
  );
}
