export function BananaMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      {/* outline, then fill: a fat crescent with a little stem */}
      <path
        d="M6 13c1.5 9 11 14 20 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d="M6 13c1.5 9 11 14 20 7" fill="none" stroke="#FFD43B" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M26 20l2.5-4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M9.5 15.5c1.8 4.6 6.5 7.3 11.5 6.2" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <BananaMark className="h-7 w-7 -rotate-12" />
      <span className="font-serif text-[1.5rem] font-semibold leading-none tracking-[-0.035em] text-ink">BuzBanana</span>
    </span>
  );
}
