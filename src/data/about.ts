import type { IconName } from "@/components/ui/icon";

export const aboutSection = { accent: "A", title: "bout me", hint: "My passport. Tap it to turn the page." };

type Page = { tab: string; icon: IconName; ink: string; seal: string; title: string; text: string };

export const pages: Page[] = [
  { tab: "Home", icon: "pin", ink: "text-orange-600", seal: "ODISHA • WHERE I’M FROM •", title: "I’m from Odisha", text: "OdiaIcons and OdiaUI carry home into my work." },
  { tab: "Study", icon: "cap", ink: "text-indigo-600", seal: "GIFT • BHUBANESWAR • MCA •", title: "MCA at GIFT", text: "I did my MCA at GIFT, Bhubaneswar." },
  { tab: "Now", icon: "briefcase", ink: "text-red-600", seal: "BANGALORE • INDIA • NOW •", title: "Now in Bangalore", text: "3+ years designing and building fast, human websites." },
  { tab: "Icons", icon: "layers", ink: "text-green-700", seal: "ODIAICONS • 415 ICONS •", title: "415 icons", text: "OdiaIcons has passed 700 downloads." },
  { tab: "App", icon: "heart", ink: "text-amber-700", seal: "GRABIT2ME • PWA • WEEKLY •", title: "Grabit2Me", text: "A progressive web app with 100+ weekly users." },
];
