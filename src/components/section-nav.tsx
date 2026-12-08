"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./icons";

export type SectionLink = { id: string; label: string; icon: IconName };

/**
 * Sommaire collant des pages longues (Applications, Services) :
 * la section visible est mise en évidence et une barre indique la progression.
 */
export function SectionNav({ items, label }: { items: SectionLink[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const [progress, setProgress] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    const onScroll = () => {
      const first = sections[0];
      const last = sections[sections.length - 1];
      if (!first || !last) return;
      const start = first.offsetTop - window.innerHeight * 0.4;
      const end = last.offsetTop + last.offsetHeight - window.innerHeight * 0.6;
      setProgress(Math.min(1, Math.max(0, (window.scrollY - start) / (end - start))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  // Garde l'onglet actif visible dans la barre (utile sur mobile).
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (el && list) list.scrollTo({ left: el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label={label} className="sticky top-16 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="container-page">
        <ul ref={listRef} className="flex gap-1 overflow-x-auto py-2.5 [scrollbar-width:none]">
          {items.map((it, i) => {
            const on = it.id === active;
            return (
              <li key={it.id} data-id={it.id} className="shrink-0">
                <a
                  href={`#${it.id}`}
                  aria-current={on ? "location" : undefined}
                  className={`inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
                    on ? "bg-ink-900 text-white shadow-md" : "text-slate-600 hover:bg-slate-100 hover:text-ink-900"
                  }`}
                >
                  <span className={`text-xs font-extrabold ${on ? "text-brand-300" : "text-slate-400"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Icon name={it.icon} size={16} className={on ? "text-white" : "text-brand-600"} />
                  {it.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="h-0.5 bg-slate-100" aria-hidden="true">
        <div
          className="h-full origin-left bg-gradient-to-r from-brand-600 to-accent-500 transition-transform duration-150"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </nav>
  );
}
