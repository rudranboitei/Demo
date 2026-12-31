import cover1 from "@/assets/images/books/cover-1.webp";
import cover2 from "@/assets/images/books/cover-2.webp";
import cover3 from "@/assets/images/books/cover-3.webp";
import cover4 from "@/assets/images/books/cover-4.webp";

export const shelfSection = {
  accent: "B",
  title: "ookshelf",
  hint: "Tap a book to pull it out. Tap it again to open it.",
  labels: {
    books: "Books",
    open: "Open book",
    close: "Close book",
    find: "Find this book",
    previous: "Previous book",
    next: "Next book",
  },
};

export type Book = {
  title: string;
  author: string;
  note: string;
  lang?: "or";
  cover: string;
  /** Cover and binding colour. */
  color: string;
  /** Lettering on the spine. */
  ink: string;
  /** Size in pixels at full scale. */
  height: number;
  thickness: number;
  /** Cover width divided by height. */
  ratio: number;
};

const openLibrary = (id: number) => `https://covers.openlibrary.org/b/id/${id}-L.jpg`;

export const books: Book[] = [
  { title: "ମୁଁ ବି କର୍ଣ୍ଣ", author: "Bhanumati Sahu", note: "An Odia novel by Bhanumati Sahu.", lang: "or", cover: cover1.src, color: "#a3161b", ink: "#ffe9b8", height: 250, thickness: 42, ratio: 0.646 },
  { title: "ନୂଆ ଜାଗାରେ", author: "Arun Kamal · translated by Suchitra Panigrahi", note: "Arun Kamal’s award-winning poetry, in Suchitra Panigrahi’s Odia translation.", lang: "or", cover: cover2.src, color: "#52605c", ink: "#f4f1dc", height: 236, thickness: 36, ratio: 0.633 },
  { title: "The Transcriptionist", author: "Amy Rowland", note: "A novel about a newspaper transcriptionist who cannot let go of one small news story.", cover: cover3.src, color: "#2f6f66", ink: "#ffffff", height: 244, thickness: 40, ratio: 0.668 },
  { title: "The Shadow in the Woods", author: "", note: "Something is watching from between the trees.", cover: cover4.src, color: "#3b3552", ink: "#f7d98b", height: 226, thickness: 34, ratio: 0.706 },
  { title: "The Design of Everyday Things", author: "Donald A. Norman", note: "Why some doors, taps and buttons confuse us, and how design can fix it.", cover: openLibrary(8749094), color: "#b98a12", ink: "#1c1300", height: 252, thickness: 48, ratio: 0.66 },
  { title: "Don't Make Me Think", author: "Steve Krug", note: "A short, friendly guide to making websites people can use without effort.", cover: openLibrary(10329409), color: "#1f2937", ink: "#f9fafb", height: 232, thickness: 34, ratio: 0.66 },
  { title: "Steal Like an Artist", author: "Austin Kleon", note: "Ten ideas on creativity: collect influences, remix them and keep making.", cover: openLibrary(7284187), color: "#e7e2d6", ink: "#161616", height: 214, thickness: 38, ratio: 0.66 },
  { title: "Wings of Fire", author: "A.P.J. Abdul Kalam", note: "Kalam’s autobiography, from a boyhood in Rameswaram to India’s missile programme.", cover: openLibrary(15122217), color: "#7a3b14", ink: "#ffd9a0", height: 246, thickness: 44, ratio: 0.66 },
];

export const findBookUrl = (book: Book) =>
  `https://www.google.com/search?q=${encodeURIComponent(`${book.title} ${book.lang ? "" : book.author} book`)}`;
