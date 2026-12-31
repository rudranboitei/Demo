import { ScrollWheel } from "@/components/ui/scroll-wheel";
import { About } from "@/components/about/about";
import { Experience } from "@/components/experience/experience";
import { Hero } from "@/components/hero/hero";
import { Projects } from "@/components/projects/projects";
import { Testimonials } from "@/components/testimonials/testimonials";
import { Hire } from "@/components/hire/hire";
import { Bookshelf } from "@/components/shelf/bookshelf";
import { Footer } from "@/components/footer/footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Bookshelf />
        <Testimonials />
        <Hire />
        <ScrollWheel />
      </main>
      <Footer />
    </>
  );
}
