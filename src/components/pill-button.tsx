import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "lime" | "light" | "dark";
  className?: string;
};

const styles = {
  lime: { pill: "bg-lime text-ink", dot: "bg-white text-ink" },
  light: { pill: "bg-white text-ink", dot: "bg-ink text-white" },
  dark: { pill: "bg-ink text-white", dot: "bg-lime text-ink" },
};

/**
 * Pill button with a dot that slides across on hover while the label
 * shifts the other way.
 */
export function PillButton({
  href,
  children,
  variant = "lime",
  className,
}: Props) {
  const s = styles[variant];
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex h-12 items-center rounded-full pr-6 pl-13 text-[0.95rem] font-semibold whitespace-nowrap transition-[padding] duration-300 ease-out hover:pr-13 hover:pl-6",
        s.pill,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1.5 left-1.5 size-9 rounded-full transition-[left] duration-300 ease-out group-hover:left-[calc(100%-2.625rem)]",
          "grid place-items-center",
          s.dot,
        )}
      >
        <ArrowUpRight
          strokeWidth={2.25}
          className="size-4 transition-transform duration-300 group-hover:rotate-45"
        />
      </span>
      {children}
    </Link>
  );
}
