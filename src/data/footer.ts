export const footer = {
  name: "Rudra Narayan Boitei",
  about: "Frontend engineer who builds AI products. Based in Bangalore, from Jajpur, Odisha.",
  email: "rudranboitei@gmail.com",
  timeZone: "Asia/Kolkata",
  /** The big signature: the first letter uses the decorative font. */
  wordmark: { initial: "R", rest: "udra" },
  dropAgain: "Drop the cats again",
  toTop: "Back to top ↑",
  projectsTitle: "Projects",
  projects: [
    { name: "OdiaUI", about: "Copy-paste React components with an Odia touch", href: "https://odiaui.xyz" },
    { name: "OdiaIcons", about: "React icons of temples, boats, dance and festivals", href: "https://icons.odiaui.xyz" },
    { name: "Grabit2Me", about: "Paste a link, save the video or image", href: "https://grabit2me.rudranboitei.com" },
    { name: "Mate Pachara", about: "A daily Odisha quiz, district against district", href: "https://matepachara.fun" },
  ],
  socialsTitle: "Find me",
  socials: [
    { name: "X", href: "https://x.com/rudranboitei" },
    { name: "GitHub", href: "https://github.com/rudranboitei" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/rudranboitei" },
    { name: "Instagram", href: "https://instagram.com/rudranboitei" },
    { name: "Website", href: "https://rudranboitei.com" },
    { name: "Résumé", href: "https://rudranboitei.com/resume.pdf" },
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
