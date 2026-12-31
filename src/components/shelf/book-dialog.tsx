"use client";

import { motion } from "motion/react";
import { AnimatedDialog } from "@/components/ui/animated-dialog";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import { DialogCloseButton } from "@/components/ui/dialog-close";
import { findBookUrl, shelfSection, type Book } from "@/data/books";
import { odia } from "@/fonts";
import { useMediaQuery } from "@/hooks/use-media-query";
import { BookCover } from "./book-cover";

type Props = { book: Book; open: boolean; onOpenChange: (open: boolean) => void };

/** The chosen book, opening on its hinge. */
export function BookDialog({ book, open, onOpenChange }: Props) {
  const wide = useMediaQuery("(min-width: 700px)");
  const { labels } = shelfSection;
  const turn = { delay: 0.35, duration: 1.1, ease: [0.55, 0.05, 0.2, 1] as const };

  return (
    <AnimatedDialog
      open={open}
      onOpenChange={onOpenChange}
      title={book.title}
      trigger={<Button className="h-11 rounded-full bg-black px-6 text-[14px] font-medium text-white active:scale-95">{labels.open}</Button>}
      className="w-[min(300px,86vw)]"
    >
      {/* On wide screens the pages slide right so the open spread stays centred. */}
      <motion.div className="relative aspect-2/3 perspective-[1600px]" initial={{ x: 0 }} animate={{ x: wide ? "50%" : 0 }} transition={turn}>
        <DialogCloseButton className="-top-12 right-0 bg-white" />
        <div className="absolute inset-0 flex flex-col rounded-r-xl bg-stone-50 bg-linear-to-r from-black/15 via-transparent via-12% to-transparent p-7 text-stone-900 shadow-2xl shadow-black/50">
          {!wide && <BookCover book={book} className="mb-4 aspect-2/3 w-22 shrink-0 rounded-[3px] shadow-md" />}
          <h3 lang={book.lang} className={cn("text-[24px] leading-tight font-medium", book.lang && odia.className)}>{book.title}</h3>
          {book.author && <p className="mt-2 text-[13px] text-stone-500">{book.author}</p>}
          <span aria-hidden="true" className="my-4 h-px w-12 bg-stone-300" />
          <p className="mb-4 text-[15px] leading-relaxed">{book.note}</p>
          <ButtonLink href={findBookUrl(book)} className="mt-auto h-11 rounded-full bg-stone-900 text-[14px] text-white">
            {labels.find} ↗
          </ButtonLink>
        </div>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-left transform-3d"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: wide ? -178 : -115, opacity: wide ? 1 : 0 }}
          transition={{ ...turn, opacity: { delay: 1.1, duration: 0.3 } }}
        >
          <BookCover book={book} className="absolute inset-0 rounded-r-xl backface-hidden" />
          <span className="absolute inset-0 grid rotate-y-180 place-items-center rounded-l-xl p-5 backface-hidden" style={{ backgroundColor: book.color }}>
            <span className="grid size-full place-items-center rounded-l-md bg-stone-100 bg-linear-to-l from-black/15 to-transparent to-20%">
              <BookCover book={book} className="aspect-2/3 w-3/5 -rotate-3 rounded-[3px] shadow-lg shadow-black/30" />
            </span>
          </span>
        </motion.div>
      </motion.div>
    </AnimatedDialog>
  );
}
