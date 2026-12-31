import type { Book } from "@/data/books";
import { Book3D } from "./book-3d";

const WOOD = "bg-[repeating-linear-gradient(92deg,transparent_0_14px,#00000026_14px_15px,transparent_15px_37px,#ffffff12_37px_39px)]";

function Bookend({ height }: { height: number }) {
  return (
    <span aria-hidden="true" className="relative w-2.5 shrink-0 rounded-t-full bg-linear-to-r from-amber-700 via-amber-200 to-amber-800 shadow-md shadow-black/60" style={{ height }} />
  );
}

/** One plank with its books, back wall and lamp light. */
export function ShelfRow({ books, selected, scale }: { books: Book[]; selected: string; scale: number }) {
  return (
    <div>
      <div className="relative flex items-end justify-center px-3" style={{ height: 300 * scale }}>
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-radial-[65%_90%_at_50%_0%] from-amber-200/25 to-transparent" />
        <Bookend height={70 * scale} />
        <div className="flex items-end gap-[2px]">
          {books.map((book) => (
            <Book3D key={book.title} book={book} scale={scale} selected={book.title === selected} />
          ))}
        </div>
        <Bookend height={70 * scale} />
      </div>
      {/* Plank: top surface, then front edge. */}
      <div aria-hidden="true" className="relative">
        <div className={`h-2.5 bg-amber-800 bg-linear-to-b from-black/50 to-transparent ${WOOD}`} />
        <div className="h-4 rounded-b-[3px] border-t border-amber-200/40 bg-linear-to-b from-amber-700 to-amber-950 shadow-xl shadow-black/60" />
      </div>
    </div>
  );
}
