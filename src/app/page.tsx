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
        <Bookshelf />
        <Testimonials />
        <Hire />
      </main>
      <Footer />
    </>
  );
}
