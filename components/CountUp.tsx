"use client";

import { useEffect, useRef, useState } from "react";

type Format = "lakh" | "pct" | "int";

function fmt(v: number, format: Format, decimals: number) {
  if (format === "lakh") return `₹${(v / 1e5).toFixed(decimals)}L`;
  if (format === "pct") return `${v.toFixed(decimals)}%`;
  return Math.round(v).toLocaleString("en-IN");
}

/** Server renders the final number (good for SEO and no-JS); the client counts up to it once it's visible. */
export function CountUp({
  value,
  format = "int",
  decimals = 1,
  duration = 1400,
}: {
  value: number;
  format?: Format;
  decimals?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(() => fmt(value, format, decimals));

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        setDisplay(fmt(value * eased, format, decimals));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        io.disconnect();
        run();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, format, decimals, duration]);

  return (
    <span ref={ref} className="num">
      {display}
    </span>
  );
}
