import { cn } from "./cn";

const icons = {
  pin: { shape: <path d="M12 22s-7-6.200-7-12a7 7 0 0 1 14 0c0 5.800-7 12-7 12z" />, line: "M12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" },
  cap: { shape: <path d="M12 4l10 5-10 5L2 9z" />, line: "M6 12v4c3 3 9 3 12 0v-4M22 9v5" },
  overview: { shape: <><rect x="3" y="3" width="8" height="8" rx="2.5" /><rect x="13" y="13" width="8" height="8" rx="2.5" /></>, line: "M13 5.5h7M13 9h5M4 15.5h7M4 19h5" },
  done: { shape: <rect x="3" y="3" width="18" height="18" rx="6" />, line: "M8 12.5l3 3 5.5-6.5" },
  layers: { shape: <path d="M12 3l9 5-9 5-9-5z" />, line: "M3 13l9 5 9-5" },
  heart: { shape: <path d="M12 21C5 16 2 12.5 2 8.5A5 5 0 0 1 12 6a5 5 0 0 1 10 2.5c0 4-3 7.5-10 12.5z" />, line: "M6 12h3l1.5-3 3 6 1.5-3h3" },
  external: { shape: <circle cx="12" cy="12" r="10" />, line: "M9 15l6-6M10 9h5v5" },
  download: { shape: <circle cx="12" cy="12" r="10" />, line: "M12 7v9M8.5 12.5 12 16l3.5-3.5" },
  mail: { shape: <rect x="3" y="5" width="18" height="14" rx="4" />, line: "M6 9l6 4 6-4" },
  code: { shape: <rect x="3" y="4" width="18" height="16" rx="4" />, line: "M9 9l-3 3 3 3M15 9l3 3-3 3" },
  briefcase: { shape: <rect x="3" y="7" width="18" height="13" rx="4" />, line: "M9 7V5h6v2M3 12h18" },
  instagram: { shape: <rect x="3" y="3" width="18" height="18" rx="6" />, line: "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17 7h.01" },
};

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const { shape, line } = icons[name];
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5.75 shrink-0", className)}>
      <g fill="currentColor" opacity=".35">{shape}</g>
      <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
