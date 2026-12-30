"use client";

import { useEffect, useRef, useState } from "react";
import { Field } from "@base-ui/react/field";
import { Form } from "@base-ui/react/form";
import { Input } from "@base-ui/react/input";
import { AnimatedDialog } from "@/components/ui/animated-dialog";
import { Button } from "@/components/ui/button";
import { askAi, links } from "@/data/hero";
import { useIsMac } from "@/hooks/use-is-mac";

const kbd = "inline-block font-sans h-3.75 min-w-4 rounded bg-neutral-100 text-[11px] leading-3.75";

export function AskAiDialog() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [first, second] = useIsMac() ? askAi.keys.mac : askAi.keys.other;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const combo = (event.metaKey || event.ctrlKey) && event.altKey;
      if (combo && /^(Alt|Meta|Control)$/.test(event.key)) setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const submit = (values: Record<string, unknown>) => {
    const question = String(values.question ?? "").trim();
    if (!question) return;
    window.open(links.askAi(question), "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <AnimatedDialog
      open={open}
      onOpenChange={setOpen}
      title={askAi.title}
      initialFocus={inputRef}
      backdropClassName="bg-black/25"
      viewportClassName="items-start px-4 pt-[18vh]"
      className="w-[min(420px,100%)]"
      trigger={
        <Button className="mx-auto mt-3.5 flex min-h-10 gap-1 px-3.5 text-[12px] leading-4 tracking-[-0.01em] text-neutral-500 lg:text-[13px]">
          <span className="flex gap-1 pointer-coarse:hidden">
            {askAi.prefix} <kbd className={kbd}>{first}</kbd> + <kbd className={kbd}>{second}</kbd> {askAi.suffix}
          </span>
          <span className="hidden pointer-coarse:inline">{askAi.touchLabel}</span>
        </Button>
      }
    >
      <Form onFormSubmit={submit} className="flex gap-2 rounded-[14px] border border-neutral-200 bg-white p-2 shadow-2xl">
        <Field.Root name="question" className="flex min-w-0 flex-1">
          <Input ref={inputRef} aria-label={askAi.inputLabel} placeholder={askAi.placeholder} autoComplete="off" className="w-full bg-transparent px-2 text-base outline-none" />
        </Field.Root>
        <Button type="submit" className="rounded-lg bg-black px-3.5 py-2 text-[14px] text-white">
          {askAi.submit}
        </Button>
      </Form>
    </AnimatedDialog>
  );
}
