import { geraldine } from "@/fonts";
import { cn } from "./cn";

/** The decorative capital used in headings. */
export function AccentLetter({ children }: { children: string }) {
  return (
    <span className={cn(geraldine.className, "mr-[0.04em] text-[1.25em] leading-0 font-normal tracking-normal")}>
      {children}
    </span>
  );
}
