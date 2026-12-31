"use client";

import { Toggle } from "@base-ui/react/toggle";
import { motion, useReducedMotion, type Transition } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/cn";
import type { Book } from "@/data/books";
import { odia } from "@/fonts";
import { BookCover } from "./book-cover";

const PAGES = "bg-stone-100 bg-[repeating-linear-gradient(90deg,transparent_0_2px,#0000001f_2px_3px)]";

export function Book3D({ book, selected, scale }: { book: Book; selected: boolean; scale: number }) {
  const still = useReducedMotion();
  const height = book.height * scale;
  const thickness = book.thickness * scale;
  const width = height * book.ratio;
  const move: Transition = still ? { duration: 0 } : { duration: 0.85, ease: [0.3, 0.9, 0.25, 1] };
  const band = "absolute inset-x-0 h-px bg-current/45 shadow-[0_3px_0_0_currentColor]";

  return (
    <Toggle
      value={book.title}
      aria-label={book.title}
      render={<Button className="group relative block shrink-0 rounded-sm" />}
      style={{ height, zIndex: selected ? 20 : 1 }}
    >
      <motion.span className="relative block h-full perspective-[1400px]" initial={false} animate={{ width: selected ? width : thickness }} transition={move}>
        {/* Contact shadow on the plank. */}
        <motion.span
          aria-hidden="true"
          className="absolute -bottom-1.5 h-3 rounded-[50%] bg-black/70 blur-[5px]"
          style={{ left: "4%", right: "4%" }}
          initial={false}
          animate={{ opacity: selected ? 0.45 : 0.9, scaleX: selected ? 0.85 : 1.1 }}
          transition={move}
        />
        <motion.span
          className="absolute top-0 left-1/2 block h-full transform-3d"
          style={{ width: thickness, marginLeft: -thickness / 2, transformOrigin: `50% 50% ${-width / 2}px` }}
          initial={false}
          animate={
            selected
              ? { rotateY: -90, y: -18, z: width / 2 - thickness / 2 + 24 }
              : { rotateY: 0, y: 0, z: 0 }
          }
          transition={move}
        >
          <span className="block size-full transition-transform duration-300 group-hover:-translate-y-2.5 group-focus-visible:-translate-y-2.5 group-data-pressed:translate-y-0 transform-3d">
            {/* Spine */}
            <span
              className="absolute inset-0 overflow-hidden rounded-[3px] backface-hidden"
              style={{ backgroundColor: book.color, color: book.ink }}
            >
              <span aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-black/55 via-white/15 via-35% to-black/45" />
              <span aria-hidden="true" className={cn(band, "top-[7%]")} />
              <span aria-hidden="true" className={cn(band, "bottom-[9%]")} />
              <span className="absolute inset-x-0 top-[11%] bottom-[13%] flex items-center justify-center">
                <span
                  lang={book.lang}
                  className={cn("max-h-full overflow-hidden font-medium text-ellipsis whitespace-nowrap [writing-mode:vertical-rl]", book.lang && odia.className)}
                  style={{ fontSize: Math.max(9, 13.5 * scale * (book.title.length > 24 ? 0.85 : 1)) }}
                >
                  {book.title}
                </span>
              </span>
            </span>
            {/* Front cover, hinged back from the spine's right edge. */}
            <span className="absolute top-0 block h-full origin-left rotate-y-90 backface-hidden" style={{ left: thickness, width }}>
              <BookCover book={book} className="size-full rounded-r-[4px] shadow-2xl shadow-black/60" />
            </span>
            {/* Page block, seen from above. */}
            <span aria-hidden="true" className={cn("absolute top-0 left-0 w-full origin-top -rotate-x-90 backface-hidden", PAGES)} style={{ height: width }} />
          </span>
        </motion.span>
      </motion.span>
    </Toggle>
  );
}
