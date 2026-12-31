"use client";

import { useState } from "react";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { MotionConfig } from "motion/react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { books, shelfSection, type Book } from "@/data/books";
import { useElementWidth } from "@/hooks/use-element-width";
import { tick } from "@/hooks/tick";
import { BookDialog } from "./book-dialog";
import { BookInfo } from "./book-info";
import { ShelfRow } from "./shelf-row";

/** Narrow screens get two planks so the books stay large enough to read. */
const ONE_ROW_FROM = 620;

/** Width a plank needs at full size: all spines, plus the widest book turned round. */
function rowWidth(row: Book[]) {
  const spines = row.reduce((sum, book) => sum + book.thickness + 2, 0);
  const turned = Math.max(...row.map((book) => book.height * book.ratio - book.thickness));
  return spines + turned + 64;
}

export function Bookshelf() {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const book = books[index];
  const { labels } = shelfSection;

  const rows = width && width < ONE_ROW_FROM ? [books.slice(0, 4), books.slice(4)] : [books];
  const scale = width ? Math.min(1, width / Math.max(...rows.map(rowWidth))) : 1;

  const select = (next: number) => {
    tick();
    setIndex((next + books.length) % books.length);
  };
  const changeOpen = (next: boolean) => {
    tick();
    setOpen(next);
  };
  const arrow = "size-11 rounded-full border border-neutral-200 text-[18px] active:scale-90";

  return (
    <MotionConfig reducedMotion="user">
      <section id="shelf" aria-label="Bookshelf" className="px-4 py-16 text-center">
        <SectionHeading {...shelfSection} />

        <div ref={ref} className="mx-auto w-full max-w-180">
          <ToggleGroup
            aria-label={labels.books}
            value={[book.title]}
            // An empty value means the selected book was tapped again.
            onValueChange={([title]) => (title ? select(books.findIndex((b) => b.title === title)) : changeOpen(true))}
            className={`flex flex-col gap-3 overflow-hidden rounded-[28px] border-8 border-amber-950 bg-stone-900 px-1 pb-3 shadow-2xl shadow-black/30 ${width ? "" : "invisible"}`}
          >
            {rows.map((row) => (
              <ShelfRow key={row[0].title} books={row} selected={book.title} scale={scale} />
            ))}
          </ToggleGroup>
        </div>

        <div className="mt-6">
          <BookInfo book={book} />
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <Button aria-label={labels.previous} onClick={() => select(index - 1)} className={arrow}>←</Button>
          <BookDialog book={book} open={open} onOpenChange={changeOpen} />
          <Button aria-label={labels.next} onClick={() => select(index + 1)} className={arrow}>→</Button>
        </div>
      </section>
    </MotionConfig>
  );
}
