import desk from "@/assets/images/about/desk.webp";
import nandan from "@/assets/images/about/nandan.webp";
import sunset from "@/assets/images/about/sunset.webp";
import hills from "@/assets/images/about/hills.webp";
import dam from "@/assets/images/about/dam.webp";
import museum from "@/assets/images/about/museum.webp";
import jump from "@/assets/images/about/jump.webp";

export const aboutSection = { accent: "A", title: "bout me", hint: "The person behind the commits." };

export const photos = [
  { src: desk, caption: "My desk, where the work happens", tilt: -3 },
  { src: nandan, caption: "At Nandankanan, Odisha", tilt: 4 },
  { src: sunset, caption: "Golden hour by the fields", tilt: -5 },
  { src: hills, caption: "Up in the hills", tilt: 3 },
  { src: dam, caption: "Grey skies, full reservoir", tilt: -2 },
  { src: museum, caption: "Me and a very quiet pilot", tilt: 5 },
  { src: jump, caption: "Not everything is serious", tilt: -4 },
];

export const intro = [
  "I’m Rudra, a frontend engineer from Odisha, now in Bangalore. For 3+ years I’ve built production web apps with React, Next.js and TypeScript, including AI-powered e-commerce tools that online businesses use.",
  "These days I work for myself: client apps, my own products, and open source inspired by Odia culture.",
];

export const facts = [
  { icon: "cap", label: "MCA, GIFT Bhubaneswar", note: "2021 – 2023" },
  { icon: "layers", label: "OdiaIcons and OdiaUI", note: "Icons and components with Odia roots" },
  { icon: "download", label: "Grabit2Me", note: "A media downloader PWA, 100+ weekly users" },
] as const;
