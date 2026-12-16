import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

/** A real screenshot of a project, framed in a simple browser window. */
export function SiteShot({
  src,
  alt,
  url,
  className,
  sizes = "(min-width: 1024px) 40vw, 90vw",
}: {
  src: StaticImageData;
  alt: string;
  url?: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)]",
        className,
      )}
    >
      <div className="flex shrink-0 items-center gap-1.5 bg-[#ececec] px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            aria-hidden="true"
            className="size-2 rounded-full bg-black/20"
          />
        ))}
        {url && (
          <span className="ml-2 truncate rounded-full bg-white px-3 py-0.5 text-[0.7rem] text-black/50">
            {url}
          </span>
        )}
      </div>
      <div className="relative flex-1">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          placeholder="blur"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
