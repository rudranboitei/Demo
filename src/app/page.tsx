import { About } from "@/components/about/about";
import { Experience } from "@/components/experience/experience";
import { Footer } from "@/components/footer/footer";
import { Hero } from "@/components/hero/hero";
import { Hire } from "@/components/hire/hire";
import { Projects } from "@/components/projects/projects";
import { Bookshelf } from "@/components/shelf/bookshelf";
import { Chapter } from "@/components/story/chapter";
import { SmoothScroll } from "@/components/ui/smooth-scroll";

export default function Home() {
  return (
    <SmoothScroll>
      <main>
        <Hero />
        <Chapter line="I’m from Odisha @pin and I build in Bangalore. Start with the work @layers" />
        <Projects />
        <Chapter flip line="Now meet the person behind it @heart" />
        <About />
        <Chapter line="Three years at Typof @briefcase then out on my own @code" />
        <Experience />
        <Chapter flip line="Away from the screen, there’s a shelf @overview" />
        <Bookshelf />
        <Chapter line="The next chapter could be one we build together @mail" />
        <Hire />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
