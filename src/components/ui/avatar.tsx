import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { StaticImageData } from "next/image";
import { cn } from "./cn";

type Props = {
  alt: string;
  className?: string;
  /** A bundled image, or a remote URL. */
  image: StaticImageData | string;
  /** Shown while loading, or if the image fails. */
  fallback?: StaticImageData;
};

export function Avatar({ image, fallback, alt, className }: Props) {
  return (
    <BaseAvatar.Root className={cn("block overflow-hidden rounded-full", className)}>
      <BaseAvatar.Image src={typeof image === "string" ? image : image.src} alt={alt} draggable={false} className="size-full object-cover" />
      <BaseAvatar.Fallback
        role="img"
        aria-label={alt}
        className="block size-full bg-neutral-100 bg-cover"
        style={fallback && { backgroundImage: `url("${fallback.src}")` }}
      />
    </BaseAvatar.Root>
  );
}
