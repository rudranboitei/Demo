import { Button as BaseButton } from "@base-ui/react/button";
import { cn } from "./cn";

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 outline-offset-3 transition focus-visible:outline-2 focus-visible:outline-blue-600";

const variants = {
  plain: "",
  solid: "h-12 rounded-full bg-black px-7 text-base/normal font-medium text-white hover:-translate-y-0.5 active:scale-95",
  soft: "h-12 rounded-full bg-neutral-100 px-7 text-base/normal font-medium text-black hover:-translate-y-0.5 active:scale-95",
  dark: "rounded-full bg-linear-to-b from-neutral-800 to-black text-white shadow-lg shadow-black/25",
  round: "size-15 shrink-0 rounded-full border border-neutral-200",
  pill: "gap-1.5 rounded-full bg-neutral-100 px-2.5 py-2 text-[12px]",
  close: "absolute z-20 size-8.5 rounded-full bg-white/80 text-[14px] text-neutral-900",
};

export type Variant = keyof typeof variants;

/** For actions. */
export function Button({ variant = "plain", className, ...props }: Omit<BaseButton.Props, "className"> & { variant?: Variant; className?: string }) {
  return <BaseButton className={cn(base, variants[variant], className)} {...props} />;
}

/** For navigation: a real anchor that shares the button styles. */
export function ButtonLink({ variant = "plain", className, ...props }: React.ComponentProps<"a"> & { variant?: Variant }) {
  const external = props.href?.startsWith("http");
  return (
    <a
      className={cn(base, variants[variant], className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    />
  );
}
