"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "./icons";

type Logo = { name: string; logo: string; since: string };

/**
 * Logos clients en couleur qui défilent en boucle.
 * Pause au survol, au focus ou avec le bouton ; défilement désactivé si « réduire les animations ».
 */
export function LogoMarquee({ items }: { items: Logo[] }) {
  const [paused, setPaused] = useState(false);
  // 4 copies : chaque moitié couvre toujours la largeur visible, la boucle à -50 % est donc invisible.
  const loop = [...items, ...items, ...items, ...items];

  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <div className="group relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul
          className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ animationDuration: `${items.length * 6}s`, animationPlayState: paused ? "paused" : undefined }}
        >
          {loop.map((c, i) => (
            <li key={`${c.name}-${i}`} aria-hidden={i >= items.length} className="flex w-44 shrink-0 justify-center px-5">
              <span className="relative block h-16 w-full transition-transform duration-300 hover:scale-110" title={`${c.name} · ${c.since}`}>
                <Image
                  src={c.logo}
                  alt={i < items.length ? c.name : ""}
                  fill
                  sizes="144px"
                  className="object-contain mix-blend-multiply"
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Relancer le défilement des logos" : "Mettre en pause le défilement des logos"}
        className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 ring-1 ring-slate-200 transition hover:text-brand-700 hover:ring-brand-300 sm:inline-flex motion-reduce:hidden"
      >
        {paused ? (
          <Icon name="play" size={16} />
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        )}
      </button>
    </div>
  );
}
