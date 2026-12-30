import avatar from "@/assets/images/avatar.webp";
import idCard from "@/assets/images/id-card.webp";

export const meta = {
  title: "Rudran Boitei — Product Designer & Frontend Developer",
  description: "Product Designer & React Developer in Bangalore.",
};

export const profile = {
  name: "Rudran Boitei",
  email: "rudranboitei@gmail.com",
  avatar,
  idCard,
};

export const links = {
  x: "https://x.com/rudranboitei",
  github: "https://github.com/rudranboitei",
  linkedin: "https://www.linkedin.com/in/rudranboitei",
  instagram: "https://instagram.com/rudranboitei",
  mail: `mailto:${profile.email}`,
  resume: "https://rudranboitei.com/resume.pdf",
  askAi: (question: string) =>
    `https://claude.ai/new?q=${encodeURIComponent(`About rudranboitei.com: ${question}`)}`,
};

export const hero = {
  greeting: "I’m Rudran Boitei",
  avatarLabel: "Say hi to Rudra",
  /** `accent` is the letter drawn in the decorative font. */
  title: [
    [{ text: "Product " }, { accent: "D", text: "esigner" }],
    [{ text: "& " }, { accent: "R", text: "eact Developer" }],
  ],
  lede: "who builds fast, human websites.",
  bio: "I have 3+ years of experience and I’m based in Bangalore, India. I build with React, Next.js and TypeScript, and make OdiaIcons and Grabit2Me.",
  findLabel: "Find me",
  resumeLabel: "Resume",
};

export const confettiColors = ["bg-orange-400", "bg-indigo-400", "bg-red-400", "bg-green-500"];

export const findMe = {
  title: "Let’s connect",
  tags: [
    { label: "Designer", className: "bg-indigo-100" },
    { label: "React dev", className: "bg-amber-100" },
  ],
  intro: "I design and build fast, human websites. Say hello wherever you like.",
  follow: { label: "+ Follow", href: links.x },
  round: [
    { label: "Email", href: links.mail, icon: "mail" },
    { label: "GitHub", href: links.github, icon: "code" },
  ],
  pills: [
    { label: "LinkedIn", href: links.linkedin, icon: "briefcase" },
    { label: "Instagram", href: links.instagram, icon: "instagram" },
  ],
  copy: { idle: "Copy email", done: "Copied ✓" },
} as const;

export const resume = {
  chip: "Resume",
  role: "Product Designer & React Developer",
  summary: "Bangalore · 3+ years · MCA, GIFT Bhubaneswar",
  jobs: [
    { company: "Self-employed", period: "Nov 2025 – now" },
    { company: "PairaLabs Technologies", period: "Oct – Nov 2025" },
    { company: "Typof Technologies", period: "Nov 2022 – Oct 2025" },
  ],
  skills: "React · Next.js · TypeScript · Docker · AWS EC2 · CI/CD",
  download: { label: "Download resume", href: links.resume },
  hire: { label: "Hire me →", href: links.mail },
};

export const askAi = {
  title: "Ask AI",
  prefix: "Press",
  suffix: "to ask AI",
  touchLabel: "Tap to ask AI",
  keys: { mac: ["⌘", "⌥"], other: ["Ctrl", "Alt"] },
  placeholder: "Ask anything…",
  inputLabel: "Your question",
  submit: "Ask",
};
