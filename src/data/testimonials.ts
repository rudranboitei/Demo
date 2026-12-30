import clientA from "@/assets/images/testimonials/sample-client-a.svg";
import clientB from "@/assets/images/testimonials/sample-client-b.svg";
import clientC from "@/assets/images/testimonials/sample-client-c.svg";

const remoteAvatar = (seed: string) => `https://api.dicebear.com/10.x/notionists/svg?seed=${seed}`;

export const testimonialsSection = {
  accent: "G",
  title: "ood words",
  hint: "Sample cards. Real client feedback goes here.",
  nextLabel: "Show next testimonial",
  intervalMs: 3200,
};

/** Placeholders: replace with feedback your clients have actually given. */
export const testimonials = [
  {
    name: "Sample client A",
    role: "Shop owner · placeholder",
    tag: "Website",
    quote: "Sample: what the client needed, in their own words. For example, the problem with their old website and who it was for.",
    avatar: remoteAvatar("sample-client-a"),
    fallback: clientA,
  },
  {
    name: "Sample client B",
    role: "Restaurant owner · placeholder",
    tag: "Business site",
    quote: "Sample: how it felt to work together. For example, updates, turnaround and how changes were handled.",
    avatar: remoteAvatar("sample-client-b"),
    fallback: clientB,
  },
  {
    name: "Sample client C",
    role: "Product manager · placeholder",
    tag: "Product design",
    quote: "Sample: what changed after launch. Add a real result here only if the client has confirmed it.",
    avatar: remoteAvatar("sample-client-c"),
    fallback: clientC,
  },
];

export type Testimonial = (typeof testimonials)[number];
