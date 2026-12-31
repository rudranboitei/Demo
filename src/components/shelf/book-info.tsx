"use client";

import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/components/ui/cn";
import type { Book } from "@/data/books";
import { odia } from "@/fonts";

export function BookInfo({ book }: { book: Book }) {
  return (
    <div aria-live="polite" className="mx-auto min-h-24 max-w-120">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={book.title}
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: 0.25 }}
        >
          <h3 lang={book.lang} className={cn("text-[22px] font-semibold", book.lang && odia.className)}>{book.title}</h3>
          {book.author && <p className="mt-1 text-[13px] text-neutral-500">{book.author}</p>}
          <p className="mt-2 text-[15px] leading-normal text-balance">{book.note}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
