"use client";

import { useState } from "react";
import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxGroup } from "@base-ui/react/checkbox-group";
import { projectsSection } from "@/data/projects";
import { tick } from "@/hooks/tick";
import { Card } from "./card";

export function BuiltChecklist({ items, id }: { items: string[]; id: string }) {
  const [checked, setChecked] = useState(items);

  return (
    <Card order={3} id={id} className="col-span-full overflow-hidden bg-stone-100 p-0">
      <div className="flex justify-between bg-orange-600 px-4.5 py-3.5 text-[13px] font-semibold text-white">
        <h4>{projectsSection.labels.built}</h4>
        <span>{checked.length} / {items.length}</span>
      </div>
      <CheckboxGroup
        value={checked}
        onValueChange={(value) => {
          tick();
          setChecked(value);
        }}
        className="px-4.5 pt-2.5 pb-3.5"
      >
        {items.map((item) => (
          <label key={item} className="flex cursor-pointer items-center gap-2.5 py-1.75 text-[14px]">
            <Checkbox.Root
              value={item}
              className="grid size-4.5 shrink-0 place-items-center rounded-[5px] border-[1.5px] border-stone-300 text-white outline-offset-2 focus-visible:outline-2 focus-visible:outline-blue-600 data-checked:border-neutral-900 data-checked:bg-neutral-900"
            >
              <Checkbox.Indicator className="-translate-y-px">
                <span className="block h-2.25 w-1 rotate-45 border-r-2 border-b-2 border-white" />
              </Checkbox.Indicator>
            </Checkbox.Root>
            <span className={checked.includes(item) ? "text-stone-400" : undefined}>{item}</span>
          </label>
        ))}
      </CheckboxGroup>
    </Card>
  );
}
