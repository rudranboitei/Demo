"use client";

import { useState } from "react";
import { cn } from "@/components/ui/cn";
import type { Book } from "@/data/books";
import { odia } from "@/fonts";

/** A typeset cover, with the real cover image laid over it once it loads. */
export function BookCover({ book, className }: { book: Book; className?: string }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  // An image can finish loading before React attaches its handlers.
  const check = (image: HTMLImageElement | null) => {
    if (image?.complete) (image.naturalWidth > 1 ? setLoaded : setFailed)(true);
  };

  return (
    <span className={cn("@container relative block overflow-hidden", className)} style={{ backgroundColor: book.color, color: book.ink }}>
      <span aria-hidden="true" className="absolute inset-[6%] flex flex-col items-center justify-between border border-current/40 p-[8%] text-center">
        <span className={cn("text-[11cqw] leading-tight font-bold", book.lang && odia.className)}>{book.title}</span>
        <span className="h-px w-1/3 bg-current/50" />
        <span className="text-[6cqw] tracking-wide uppercase">{book.author}</span>
      </span>
      {!failed && (
        // Remote covers can be missing, so a plain image with a fallback is used.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={check}
          src={book.cover}
          alt={`Cover of ${book.title}`}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          draggable={false}
          className={cn("absolute inset-0 size-full object-cover", !loaded && "opacity-0")}
        />
      )}
      {/* Hinge groove and a soft sheen across the jacket. */}
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-black/35 via-white/20 via-7% to-transparent to-14%" />
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-tr from-black/15 via-transparent to-white/15" />
    </span>
  );
}
