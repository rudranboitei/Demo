import { Hero } from "@/components/hero/hero";
import { Projects } from "@/components/projects/projects";
import { Testimonials } from "@/components/testimonials/testimonials";
import { Hire } from "@/components/hire/hire";

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <Testimonials />
      <Hire />
    </main>
  );
}
