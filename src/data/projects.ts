import type { StaticImageData } from "next/image";
import catFlowers from "@/assets/images/projects/cat-flowers.webp";
import catHeadphones from "@/assets/images/projects/cat-headphones.webp";
import catPaws from "@/assets/images/projects/cat-paws.webp";
import catWallet from "@/assets/images/projects/cat-wallet.webp";
import github from "@/assets/images/projects/github.svg";
import instagram from "@/assets/images/projects/instagram.svg";
import pwa from "@/assets/images/projects/pwa.svg";
import react from "@/assets/images/projects/react.svg";
import shadcn from "@/assets/images/projects/shadcn.svg";
import tailwind from "@/assets/images/projects/tailwind.svg";
import threads from "@/assets/images/projects/threads.svg";
import xWhite from "@/assets/images/projects/x-white.svg";
import x from "@/assets/images/projects/x.svg";

export type Logo = StaticImageData;

type Paper = { kind: "paper"; transform: string };
type AppTile = {
  kind: "app";
  transform: string;
  size: number;
  fill?: string;
  logo?: Logo;
  logoBox?: { offset: number; size: number };
  text?: string;
};

export type FolderArtwork = {
  back: [string, string];
  front: [string, string];
  frontOpacity?: number;
  /** Shows the contents faintly through the front flap. */
  seeThrough?: boolean;
  items: (Paper | AppTile)[];
  cat: { image: StaticImageData; x: number; y: number; width: number; height: number };
  front_details: "stickers" | "letter" | "status" | "rank";
};

export type Preview =
  | { type: "icons"; title: string }
  | { type: "accordion"; title: string; items: { question: string; answer: string }[] }
  | { type: "scan"; title: string; left: Logo; right: Logo }
  | { type: "districts"; title: string; names: string[] };

export type Project = {
  id: string;
  name: string;
  caption: string;
  stat: { value: string; label: string };
  problem: string;
  solution: string;
  built: string[];
  facts: { name: string; value: string; logo?: Logo }[];
  stack?: { label: string; items: { name: string; logo: Logo }[] };
  url: string;
  code?: string;
  preview: Preview;
  folder: FolderArtwork;
};

export const projectsSection = {
  accent: "P",
  title: "rojects",
  hint: "Tap a folder.",
  tabs: [
    { id: "overview", label: "Overview", icon: "overview" },
    { id: "built", label: "Built", icon: "done" },
    { id: "details", label: "Details", icon: "layers" },
  ],
  labels: {
    built: "What I built",
    problem: "Problem",
    solution: "Solution",
    facts: "At a glance",
    visit: "Visit site",
    code: "Code",
    close: "Close project",
  },
  githubLogo: github as Logo,
} as const;

const paper = (transform: string): Paper => ({ kind: "paper", transform });

export const projects: Project[] = [
  {
    id: "odiaicons",
    name: "OdiaIcons",
    caption: "415 icons · 700+ downloads",
    stat: { value: "700+", label: "downloads in 2 days" },
    problem: "Odia culture had few ready-made icons for developers.",
    solution: "A React icon library of temples, boats, dance and festivals.",
    built: ["Animated line icons for React", "An Odia name for every icon", "Temples, boats, dance and festivals", "Open source on GitHub"],
    facts: [
      { name: "Icon set", value: "415 icons" },
      { name: "Downloads", value: "700+ in 2 days" },
      { name: "Format", value: "React components" },
    ],
    stack: { label: "Made for", items: [{ name: "React", logo: react }] },
    url: "https://icons.odiaui.xyz",
    code: "https://github.com/rudranboitei/odia-icons",
    preview: { type: "icons", title: "Icons in the set" },
    folder: {
      back: ["#f7c64b", "#eeb22c"],
      front: ["#ffd968", "#f8bd35"],
      items: [paper("translate(36 24) rotate(-9 36 40)"), paper("translate(102 28) rotate(7 36 40)")],
      cat: { image: catHeadphones, x: 66, y: 2, width: 80, height: 80 },
      front_details: "stickers",
    },
  },
  {
    id: "odiaui",
    name: "OdiaUI",
    caption: "React components · shadcn/ui",
    stat: { value: "Copy, paste", label: "components with an Odia touch" },
    problem: "Most UI kits don’t feel like home.",
    solution: "Copy-paste React components with an Odia touch.",
    built: ["Copy-paste React components", "Built on shadcn/ui", "An Odisha-themed look", "Accordion you can try"],
    facts: [
      { name: "Base", value: "shadcn/ui" },
      { name: "Language", value: "React" },
      { name: "Use", value: "Copy and paste" },
    ],
    stack: {
      label: "Built with",
      items: [
        { name: "React", logo: react },
        { name: "shadcn/ui", logo: shadcn },
        { name: "Tailwind", logo: tailwind },
      ],
    },
    url: "https://odiaui.xyz",
    preview: {
      type: "accordion",
      title: "Try the accordion",
      items: [
        { question: "What is OdiaUI?", answer: "Odisha-themed React components." },
        { question: "How do I use it?", answer: "Copy the code and paste it in." },
        { question: "What is it built on?", answer: "shadcn/ui." },
      ],
    },
    folder: {
      back: ["#7fb0f8", "#5b93f0"],
      front: ["#a5c9ff", "#4f8ef7"],
      frontOpacity: 0.93,
      seeThrough: true,
      items: [
        { kind: "app", transform: "translate(36 36) rotate(-13 26 26)", size: 52, logo: react, logoBox: { offset: 9, size: 34 } },
        { kind: "app", transform: "translate(134 28) rotate(12 25 25)", size: 50, logo: tailwind, logoBox: { offset: 8, size: 34 } },
        { kind: "app", transform: "translate(78 14) rotate(-3 31 31)", size: 62, fill: "#eef3ff", text: "Aa" },
      ],
      cat: { image: catPaws, x: 118, y: 6, width: 74, height: 74 },
      front_details: "letter",
    },
  },
  {
    id: "grabit2me",
    name: "Grabit2Me",
    caption: "100+ weekly users · PWA",
    stat: { value: "100+", label: "weekly users" },
    problem: "Saving a video from a link takes too many steps.",
    solution: "A mobile-first PWA: paste the link and save.",
    built: ["Paste a link and save", "Videos and images", "Installable as a PWA", "No login needed"],
    facts: [
      { name: "Instagram", value: "Videos and images", logo: instagram },
      { name: "X (Twitter)", value: "Videos and images", logo: x },
      { name: "Threads", value: "Videos and images", logo: threads },
    ],
    stack: {
      label: "Works with",
      items: [
        { name: "PWA", logo: pwa },
        { name: "Instagram", logo: instagram },
        { name: "X", logo: x },
        { name: "Threads", logo: threads },
      ],
    },
    url: "https://totalgrab.in",
    code: "https://github.com/rudranboitei/grabit2me",
    preview: { type: "scan", title: "Paste, scan, save", left: instagram, right: threads },
    folder: {
      back: ["#f4f4f5", "#e6e6e9"],
      front: ["#ffffff", "#ececef"],
      items: [
        { kind: "app", transform: "translate(34 22) rotate(-14 25 25)", size: 50, logo: instagram, logoBox: { offset: 10, size: 30 } },
        { kind: "app", transform: "translate(86 9) rotate(6 26 26)", size: 52, fill: "#0e0e10", logo: xWhite, logoBox: { offset: 12, size: 28 } },
        { kind: "app", transform: "translate(137 24) rotate(13 25 25)", size: 50, logo: threads, logoBox: { offset: 10, size: 30 } },
      ],
      cat: { image: catFlowers, x: 76, y: 4, width: 82, height: 82 },
      front_details: "status",
    },
  },
  {
    id: "motepochara",
    name: "MotePochara",
    caption: "Odisha quiz · district ranks",
    stat: { value: "District", label: "vs district" },
    problem: "Odisha quizzes rarely feel like a contest.",
    solution: "Play for your district and see your rank in Odisha.",
    built: ["Odisha quiz game", "Play for your district", "See your rank in Odisha", "District against district"],
    facts: [
      { name: "Format", value: "Odisha quiz" },
      { name: "Contest", value: "District vs district" },
      { name: "Ranking", value: "Your rank in Odisha" },
    ],
    url: "https://motepochara.fun",
    preview: { type: "districts", title: "Pick your district", names: ["Khordha", "Cuttack", "Puri", "Ganjam", "Sambalpur", "Balasore"] },
    folder: {
      back: ["#4a4552", "#35313d"],
      front: ["#a7a1b8", "#6f697d"],
      frontOpacity: 0.86,
      seeThrough: true,
      items: [paper("translate(36 14) rotate(-9 36 40)"), paper("translate(108 20) rotate(8 36 40)")],
      cat: { image: catWallet, x: 58, y: -8, width: 106, height: 105 },
      front_details: "rank",
    },
  },
];
