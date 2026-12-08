"use client";

import { useEffect, useRef, useState } from "react";

/** Compteur animé déclenché à l'entrée dans l'écran (respecte « réduire les animations »). */
export function CountUp({ to, suffix = "", from }: { to: number; suffix?: string; from?: number }) {
  const start = from ?? (to > 1000 ? to - 40 : 0);
  const [value, setValue] = useState(to);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - t0) / 1400, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(Math.round(start + (to - start) * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setValue(start);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, start]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
