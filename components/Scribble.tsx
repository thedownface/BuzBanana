/** A hand-drawn underline that draws itself once. Wrap a word with it. */
export function Scribble({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        className="scribble pointer-events-none absolute -bottom-[0.14em] left-[-2%] h-[0.32em] w-[104%]"
        viewBox="0 0 300 24"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M3 15c38-7 84-10 132-9 47 1 98 4 162-4M24 20c60-5 130-6 228-3"
          fill="none"
          stroke="var(--banana)"
          strokeWidth="7"
          strokeLinecap="round"
          pathLength={1}
        />
      </svg>
    </span>
  );
}
