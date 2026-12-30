"use client";

import { motion } from "motion/react";
import { cn } from "@/components/ui/cn";

/** A panel tile that drops into place after the folder lands. */
export function Card({ order, className, title, aside, children, ...props }: {
  order: number;
  className?: string;
  title?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: -40, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.35 + order * 0.06, duration: 0.46, ease: [0.25, 1.3, 0.4, 1] }}
      className={cn("min-w-0 rounded-[28px] bg-white p-4 shadow-lg shadow-zinc-900/5", className)}
      {...props}
    >
      {title && (
        <header className="mb-2.5 flex items-center justify-between gap-1.5 text-[14px] font-semibold">
          <h4>{title}</h4>
          {aside}
        </header>
      )}
      {children}
    </motion.section>
  );
}
