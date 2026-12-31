export const experienceSection = { accent: "E", title: "xperience", hint: "Where I’ve worked and what changed because of it." };

export const roles = [
  {
    company: "Self-employed",
    title: "Frontend Developer",
    period: "Nov 2025 – Present",
    place: "Remote",
    mark: "bg-orange-400",
    stats: [
      { to: 700, after: "+", label: "OdiaIcons downloads in 2 days" },
      { to: 100, after: "+", label: "weekly users on Grabit2Me" },
    ],
    points: [
      "Build and deploy React and Next.js apps for clients and my own products.",
      "Own the UI, testing and deployment: Docker, AWS EC2, Nginx, PM2 and CI/CD.",
    ],
    stack: ["React", "Next.js", "Docker", "AWS EC2", "Nginx"],
  },
  {
    company: "Typof Technologies",
    title: "Software Development Executive, Frontend",
    period: "Nov 2022 – Oct 2025",
    place: "Onsite, Bangalore",
    mark: "bg-indigo-400",
    stats: [
      { before: "40–", to: 50, after: "%", label: "less onboarding time for store owners" },
      { to: 25, after: "%", label: "faster page loads" },
      { to: 20, after: "%", label: "smaller JS bundle" },
      { to: 500, after: "+", label: "users on LinkTyp" },
    ],
    points: [
      "Architected an AI-powered e-commerce website builder with Next.js SSR, TypeScript and MongoDB.",
      "Cut load times with code splitting and lazy loading.",
      "Launched LinkTyp, a bio-link platform that lifted click-through rate by 30%.",
      "Led frontend architecture, code reviews and delivery across the product suite.",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "REST APIs", "Webpack", "Vite"],
  },
];
