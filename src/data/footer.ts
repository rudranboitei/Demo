import { links, profile } from "./hero";
import { projects as portfolioProjects } from "./projects";

export const footer = {
  name: profile.name,
  about: "Product Designer & React Developer in Bangalore, building fast, human websites with React, Next.js and TypeScript.",
  email: profile.email,
  timeZone: "Asia/Kolkata",
  /** The big signature: the first letter uses the decorative font. */
  wordmark: { initial: "R", rest: "udra" },
  dropAgain: "Drop the cats again",
  toTop: "Back to top ↑",
  projectsTitle: "Projects",
  projects: portfolioProjects.map((project) => ({
    name: project.name,
    about: project.caption,
    href: project.url,
  })),
  socialsTitle: "Find me",
  socials: [
    { name: "X", href: links.x },
    { name: "GitHub", href: links.github },
    { name: "LinkedIn", href: links.linkedin },
    { name: "Instagram", href: links.instagram },
    { name: "Résumé", href: links.resume },
  ],
};

export type Coat = {
  name: string;
  fur: string;
  /** Muzzle and paws. */
  light: string;
  /** Stripes, patches and ear tips. */
  mark: string;
  eye: string;
  pattern: "stripes" | "patch" | "mask" | "plain";
};

export const coats: Coat[] = [
  { name: "Ginger", fur: "#f29b45", light: "#ffe4c2", mark: "#d4701f", eye: "#2a1a0c", pattern: "stripes" },
  { name: "Midnight", fur: "#34343c", light: "#55555f", mark: "#1d1d22", eye: "#ffd23f", pattern: "plain" },
  { name: "Snowy", fur: "#f4f1ea", light: "#ffffff", mark: "#d9d3c7", eye: "#2f7fd1", pattern: "plain" },
  { name: "Smoky", fur: "#9aa3af", light: "#e5e7eb", mark: "#6b7280", eye: "#1f2937", pattern: "stripes" },
  { name: "Calico", fur: "#fbf3e6", light: "#ffffff", mark: "#e0893a", eye: "#2a1a0c", pattern: "patch" },
  { name: "Cocoa", fur: "#ecd9bd", light: "#fff4e2", mark: "#6b4a37", eye: "#2563a8", pattern: "mask" },
];
