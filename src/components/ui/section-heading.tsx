import { AccentLetter } from "./accent-letter";
import { cn } from "./cn";

export function SectionHeading({ accent, title, hint, className }: { accent: string; title: string; hint: string; className?: string }) {
  return (
    <>
      <h2 className="write-in mb-1.5 text-[32px] font-medium tracking-[-0.02em]">
        <AccentLetter>{accent}</AccentLetter>
        {title}
      </h2>
      <p className={cn("mb-5 text-[15px] text-neutral-500", className)}>{hint}</p>
    </>
  );
}
