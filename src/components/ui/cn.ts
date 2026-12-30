import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Joins classes; later Tailwind classes override earlier ones. */
export const cn = (...classes: ClassValue[]) => twMerge(clsx(classes));
