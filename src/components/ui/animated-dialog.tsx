"use client";

import { Dialog } from "@base-ui/react/dialog";
import { AnimatePresence, motion, type TargetAndTransition } from "motion/react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "./cn";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  trigger: React.ReactElement;
  children: React.ReactNode;
  className?: string;
  backdropClassName?: string;
  viewportClassName?: string;
  /** Slide up from the bottom edge on small screens. */
  slideOnMobile?: boolean;
  initialFocus?: React.RefObject<HTMLElement | null>;
};

export function AnimatedDialog({
  open,
  onOpenChange,
  title,
  trigger,
  children,
  className,
  backdropClassName = "bg-neutral-950/45 backdrop-blur-sm",
  viewportClassName = "items-center",
  slideOnMobile = false,
  initialFocus,
}: Props) {
  const mobile = useMediaQuery("(max-width: 559px)");
  const hidden: TargetAndTransition =
    slideOnMobile && mobile ? { opacity: 1, y: "100%", scale: 1 } : { opacity: 0, y: 40, scale: 0.92 };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger render={trigger} />
      <AnimatePresence>
        {open && (
          <Dialog.Portal keepMounted>
            <Dialog.Backdrop
              render={
                <motion.div
                  className={cn("fixed inset-0 z-40", backdropClassName)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
              }
            />
            <Dialog.Viewport className={cn("fixed inset-0 z-50 flex justify-center", viewportClassName)}>
              <Dialog.Popup
                initialFocus={initialFocus}
                render={
                  <motion.div
                    className={cn("relative outline-none", className)}
                    initial={hidden}
                    animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.2, 1.25, 0.4, 1] } }}
                    exit={{ ...hidden, transition: { duration: 0.2, ease: "easeIn" } }}
                  />
                }
              >
                <Dialog.Title className="sr-only">{title}</Dialog.Title>
                {children}
              </Dialog.Popup>
            </Dialog.Viewport>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
