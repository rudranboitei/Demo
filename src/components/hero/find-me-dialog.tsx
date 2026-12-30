"use client";

import { useEffect, useState } from "react";
import { AnimatedDialog } from "@/components/ui/animated-dialog";
import { Avatar } from "@/components/ui/avatar";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { DialogCloseButton } from "@/components/ui/dialog-close";
import { Icon } from "@/components/ui/icon";
import { findMe, hero, profile } from "@/data/hero";
import { tick } from "@/hooks/tick";

function CopyEmailButton() {
  const [label, setLabel] = useState<string>(findMe.copy.idle);

  useEffect(() => {
    if (label === findMe.copy.idle) return;
    const timer = setTimeout(() => setLabel(findMe.copy.idle), 2200);
    return () => clearTimeout(timer);
  }, [label]);

  const copy = async () => {
    tick();
    try {
      await navigator.clipboard.writeText(profile.email);
      setLabel(findMe.copy.done);
    } catch {
      setLabel(profile.email);
    }
  };

  return (
    <Button variant="pill" onClick={copy}>
      <Icon name="mail" />
      {label}
    </Button>
  );
}

export function FindMeDialog() {
  const [open, setOpen] = useState(false);
  const change = (next: boolean) => {
    tick();
    setOpen(next);
  };

  return (
    <AnimatedDialog
      open={open}
      onOpenChange={change}
      title={findMe.title}
      slideOnMobile
      trigger={<Button variant="solid">{hero.findLabel}</Button>}
      className="max-h-[calc(100dvh-2rem)] w-[min(380px,calc(100%-24px))] overflow-y-auto rounded-[44px] bg-linear-135 from-slate-300 via-rose-200 to-blue-200 px-3 pt-24 pb-3 shadow-2xl"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[44px] bg-radial-[70%_50%_at_80%_5%] from-orange-300 to-transparent to-75%" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[44px] bg-radial-[60%_45%_at_55%_12%] from-orange-400/80 to-transparent to-70%" />
      <DialogCloseButton className="top-3.5 right-3.5" />

      <div className="relative rounded-[34px] bg-white px-3.5 pb-3.5">
        <div className="flex items-end gap-3.5">
          <Avatar image={profile.avatar} alt={profile.name} className="-mt-11 size-26 shrink-0 shadow-lg shadow-black/20" />
          <div>
            <h2 className="text-[24px] font-semibold tracking-[-0.02em]">{profile.name}</h2>
            <ul className="mt-1.5 mb-1 flex gap-1.5">
              {findMe.tags.map((tag) => (
                <li key={tag.label} className={cn("rounded-full px-3 py-[3px] text-[12px] text-neutral-800", tag.className)}>
                  {tag.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mx-1.5 my-3.5 text-[15px] leading-normal text-neutral-500">{findMe.intro}</p>

        <div className="flex gap-2">
          <ButtonLink variant="dark" href={findMe.follow.href} className="h-15 flex-1 text-[18px]">
            {findMe.follow.label}
          </ButtonLink>
          {findMe.round.map((item) => (
            <ButtonLink key={item.label} variant="round" href={item.href} aria-label={item.label}>
              <Icon name={item.icon} />
            </ButtonLink>
          ))}
        </div>

        <div className="mt-2.5 flex flex-wrap justify-center gap-1.5">
          {findMe.pills.map((item) => (
            <ButtonLink key={item.label} variant="pill" href={item.href}>
              <Icon name={item.icon} />
              {item.label}
            </ButtonLink>
          ))}
          <CopyEmailButton />
        </div>
      </div>
    </AnimatedDialog>
  );
}
