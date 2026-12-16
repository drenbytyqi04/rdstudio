export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="inline-flex items-center gap-2 text-[1.35rem] font-bold tracking-[-0.04em]">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
          <rect width="24" height="24" rx="6" fill="#85ee00" />
          <path
            d="M6.5 17.5V6.5h5a3.5 3.5 0 0 1 0 7h-5M11 13.5l4 4"
            fill="none"
            stroke="#1e1e1e"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="7.5" r="1.6" fill="#1e1e1e" />
        </svg>
        RD Studio
      </span>
    </span>
  );
}
