import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      data-fade
      className={cn("flex items-center gap-2 text-sm font-semibold", className)}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" />
      {children}
    </p>
  );
}
