import { Fragment } from "react";
import { hero } from "@/data/hero";
import { AccentLetter } from "@/components/ui/accent-letter";

export function HeroTitle() {
  return (
    <h1 className="mt-3 text-[clamp(38px,5.4vw,68px)] leading-[1.08] font-medium tracking-[-0.035em]">
      {hero.title.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.map((part) => (
            <Fragment key={part.text}>
              {part.accent && <AccentLetter>{part.accent}</AccentLetter>}
              {part.text}
            </Fragment>
          ))}
        </Fragment>
      ))}
    </h1>
  );
}
