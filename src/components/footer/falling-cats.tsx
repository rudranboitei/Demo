"use client";

import { useImperativeHandle, type Ref } from "react";
import { useInView } from "motion/react";
import { Button } from "@/components/ui/button";
import { coats } from "@/data/footer";
import { useCatPhysics } from "@/hooks/use-cat-physics";
import { useElementWidth } from "@/hooks/use-element-width";
import { meow } from "@/hooks/meow";
import { Cat } from "./cat";

export const STAGE_HEIGHT = 300;
const SIZES = [1, 0.84, 1.14, 0.76, 0.94, 1.06, 0.8];

export function FallingCats({ ref }: { ref?: Ref<{ reset: () => void }> }) {
  const [stage, width] = useElementWidth<HTMLDivElement>();
  const inView = useInView(stage, { amount: 0.35 });
  const phone = width < 560;
  const count = width ? (phone ? 7 : 12) : 0;
  const base = phone ? Math.max(54, width * 0.18) : Math.min(92, width * 0.11);

  const { handlers, reset } = useCatPhysics({
    width,
    height: STAGE_HEIGHT,
    visible: inView,
    onTap: (i) => meow(1.5 - SIZES[i % SIZES.length] * 0.5),
  });
  useImperativeHandle(ref, () => ({ reset }), [reset]);

  return (
    <div ref={stage} className="relative w-full overflow-hidden" style={{ height: STAGE_HEIGHT }}>
      {Array.from({ length: count }, (_, i) => {
        const coat = coats[i % coats.length];
        const size = Math.round(base * SIZES[i % SIZES.length]);
        return (
          <Button
            // A new width means new sizes, so the cats are remade.
            key={`${width}-${i}`}
            {...handlers(i)}
            aria-label={`${coat.name} the cat`}
            className="group absolute top-0 left-0 origin-[50%_56%] cursor-grab touch-none rounded-full opacity-0 select-none active:cursor-grabbing"
            style={{ width: size, height: size }}
          >
            <span className="block size-full origin-bottom">
              <Cat coat={coat} />
            </span>
          </Button>
        );
      })}
    </div>
  );
}
