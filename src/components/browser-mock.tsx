import { cn } from "@/lib/utils";

type Theme = {
  bg: string;
  ink: string;
  accent: string;
  panel: string;
};

/**
 * A miniature website drawn in CSS, used as a project preview so the page
 * ships without stock photography. Swap for real screenshots of your work.
 */
export function BrowserMock({
  theme,
  title,
  className,
}: {
  theme: Theme;
  title: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "[container-type:inline-size] overflow-hidden rounded-xl border border-black/10 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)]",
        className,
      )}
      style={{ background: theme.bg, color: theme.ink }}
    >
      <div className="flex items-center gap-[1.5cqw] bg-black/10 px-[3cqw] py-[2.2cqw]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-[2cqw] rounded-full bg-current opacity-30"
          />
        ))}
        <span className="ml-[2cqw] h-[3cqw] flex-1 rounded-full bg-current opacity-10" />
      </div>
      <div className="flex flex-col gap-[4cqw] p-[5cqw]">
        <div className="flex items-center justify-between">
          <span className="text-[4cqw] font-bold tracking-tight">{title}</span>
          <span className="flex gap-[2.5cqw]">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-[1.6cqw] w-[7cqw] rounded-full bg-current opacity-30"
              />
            ))}
          </span>
        </div>
        <div className="grid grid-cols-[1.1fr_1fr] gap-[4cqw]">
          <div className="flex flex-col gap-[2.2cqw]">
            <span className="h-[4cqw] w-[95%] rounded-[1cqw] bg-current opacity-85" />
            <span className="h-[4cqw] w-[70%] rounded-[1cqw] bg-current opacity-85" />
            <span className="mt-[1cqw] h-[1.6cqw] w-[90%] rounded-full bg-current opacity-25" />
            <span className="h-[1.6cqw] w-[75%] rounded-full bg-current opacity-25" />
            <span
              className="mt-[2cqw] h-[6cqw] w-[45%] rounded-full"
              style={{ background: theme.accent }}
            />
          </div>
          <div
            className="aspect-[4/3] rounded-[2cqw]"
            style={{ background: theme.panel }}
          />
        </div>
        <div className="grid grid-cols-3 gap-[3cqw]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="aspect-[5/3] rounded-[1.6cqw] bg-current opacity-[0.08]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
