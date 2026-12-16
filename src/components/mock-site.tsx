import { cn } from "@/lib/utils";

type Variant = "wire" | "final";

/**
 * A small homepage for a fictional Prishtina bakery, rendered twice:
 * once as a blueprint wireframe and once as the finished design.
 * Both variants share the same structure, so they line up exactly
 * when one is layered over the other.
 *
 * Sizes use container query units so the mock scales like a screenshot.
 */
export function MockSite({ variant }: { variant: Variant }) {
  const wire = variant === "wire";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 flex flex-col gap-[3.2cqw] px-[4.5cqw] py-[3.2cqw] select-none",
        wire
          ? "bg-paper font-sans text-cobalt [background-image:linear-gradient(var(--color-rule)_1px,transparent_1px),linear-gradient(90deg,var(--color-rule)_1px,transparent_1px)] [background-size:2.5cqw_2.5cqw]"
          : "bg-[#f7eee2] font-sans text-[#3b2414]",
      )}
    >
      {/* Navigation */}
      <div className="flex items-center justify-between text-[1.35cqw]">
        <span
          className={cn(
            "text-[1.9cqw] font-extrabold tracking-tight",
            wire && "outline-[0.15cqw] outline-cobalt outline-dashed",
          )}
        >
          Furra e Lagjes
        </span>
        <div className="flex items-center gap-[2.6cqw]">
          <span>Menyja</span>
          <span>Rreth nesh</span>
          <span>Na gjeni</span>
          <span
            className={cn(
              "rounded-full px-[1.6cqw] py-[0.6cqw] font-semibold",
              wire
                ? "border-[0.15cqw] border-cobalt"
                : "bg-[#3b2414] text-[#f7eee2]",
            )}
          >
            Porosit
          </span>
        </div>
      </div>

      {/* Hero */}
      <div className="grid flex-1 grid-cols-[1.05fr_1fr] gap-[3.5cqw]">
        <div className="flex flex-col justify-center gap-[1.8cqw]">
          <p
            className={cn(
              "text-[4.6cqw] leading-[1.02] font-extrabold tracking-[-0.03em]",
              !wire && "text-[#3b2414]",
            )}
          >
            Bukë e freskët çdo mëngjes, që nga ora 6.
          </p>
          <p
            className={cn(
              "max-w-[34cqw] text-[1.45cqw] leading-[1.5]",
              wire ? "opacity-80" : "text-[#6b4a33]",
            )}
          >
            Piqet në Prishtinë, në të njëjtin furrë që nga viti 1987. Porosit
            deri në ora 20 dhe merre të nxehtë në mëngjes.
          </p>
          <div className="flex items-center gap-[1.6cqw] text-[1.4cqw] font-semibold">
            <span
              className={cn(
                "rounded-full px-[2.2cqw] py-[1cqw]",
                wire
                  ? "border-[0.15cqw] border-cobalt"
                  : "bg-[#c8551b] text-white",
              )}
            >
              Porosit online
            </span>
            <span className="underline underline-offset-[0.4cqw]">
              Shiko menynë
            </span>
          </div>
        </div>

        <Picture wire={wire} className="h-full">
          <Loaf />
        </Picture>
      </div>

      {/* Products */}
      <div className="grid grid-cols-3 gap-[2.2cqw]">
        {[
          ["Bukë misri", "0,80 €", "#e3b25c"],
          ["Byrek me spinaq", "1,50 €", "#d99a4e"],
          ["Kroasant me gjalpë", "1,20 €", "#c9803c"],
        ].map(([name, price, tone]) => (
          <div key={name} className="flex items-center gap-[1.4cqw]">
            <Picture wire={wire} className="aspect-square w-[6.5cqw] shrink-0">
              <span
                className="block size-[60%] rounded-full"
                style={{ background: tone }}
              />
            </Picture>
            <div className="leading-[1.25]">
              <p className="text-[1.4cqw] font-semibold">{name}</p>
              <p
                className={cn(
                  "text-[1.9cqw] font-extrabold",
                  !wire && "text-[#c8551b]",
                )}
              >
                {price}
              </p>
            </div>
          </div>
        ))}
      </div>

      {wire && <Annotations />}
    </div>
  );
}

/** Image area: a crossed box in the wireframe, the real thing in the final. */
function Picture({
  wire,
  className,
  children,
}: {
  wire: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  if (wire) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-[1.2cqw] border-[0.15cqw] border-cobalt bg-paper/60",
          className,
        )}
      >
        <svg
          className="absolute inset-0 size-full"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    );
  }
  return (
    <div
      className={cn(
        "relative grid place-items-center overflow-hidden rounded-[1.2cqw] bg-[radial-gradient(circle_at_30%_25%,#f3c98b,#d88a3c_55%,#8c4a1f)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A loaf drawn in CSS, so the mock needs no photography. */
function Loaf() {
  return (
    <span className="relative block h-[42%] w-[72%] -rotate-6 rounded-[50%] bg-[radial-gradient(ellipse_at_40%_30%,#f6d39a,#c97a33_60%,#7a3d14)] shadow-[0_2.5cqw_3cqw_-1cqw_rgba(60,25,5,0.55)]">
      {[22, 42, 62].map((left) => (
        <span
          key={left}
          className="absolute top-[18%] h-[64%] w-[9%] rotate-[28deg] rounded-full bg-[#f9e2b8]/70"
          style={{ left: `${left}%` }}
        />
      ))}
    </span>
  );
}

/** Handwritten review notes, the way a designer marks up a first draft. */
function Annotations() {
  const note =
    "absolute font-hand text-[2.3cqw] leading-[1] text-redline rotate-[-3deg]";
  return (
    <>
      <span className={cn(note, "top-[46%] left-[61%] rotate-[4deg]")}>
        real bread, shot in
        <br />
        morning light
      </span>
      <span className={cn(note, "top-[5.5%] right-[14.5%]")}>
        one clear button ↓
      </span>
      <span className={cn(note, "bottom-[2.6%] left-[30%] rotate-[-2deg]")}>
        prices big enough to read on a phone
      </span>
      <span
        className="pointer-events-none absolute top-[17%] left-[3.4%] h-[33%] w-[47%] rounded-[50%] border-[0.25cqw] border-redline/80 rotate-[-2deg]"
      />
      <span className={cn(note, "top-[12.5%] left-[38%]")}>
        say the hours here!
      </span>
    </>
  );
}
