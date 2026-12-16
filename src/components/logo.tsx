export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[1.35rem] font-bold tracking-[-0.04em] ${className ?? ""}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
        <rect width="24" height="24" rx="6" fill="#85ee00" />
        <path
          d="M7 18V6h5a3.5 3.5 0 0 1 0 7H7m4.5 0 4.5 5"
          fill="none"
          stroke="#1e1e1e"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      RD Studio
    </span>
  );
}
