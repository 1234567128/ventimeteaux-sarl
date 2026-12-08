"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { applications, services } from "@/lib/content";
import { categories, productHref, products } from "@/lib/products";
import { mainNav } from "@/lib/site";
import { Icon, type IconName } from "./icons";

type Entry = {
  title: string;
  hint: string;
  href: string;
  group: "Produits" | "Gammes" | "Services" | "Applications" | "Pages";
  image?: string;
  icon?: IconName;
  haystack: string;
};

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function buildIndex(): Entry[] {
  const entries: Omit<Entry, "haystack">[] = [
    ...categories.map((c) => ({
      title: c.name,
      hint: c.short,
      href: `/produits/${c.slug}`,
      group: "Gammes" as const,
      image: c.image,
    })),
    ...products.map((p) => {
      const cat = categories.find((c) => c.slug === p.category);
      const sub = cat?.subcategories?.find((s) => s.slug === p.subcategory);
      return {
        title: p.name,
        hint: [cat?.name, sub?.name].filter(Boolean).join(" · "),
        href: productHref(p),
        group: "Produits" as const,
        image: p.image,
      };
    }),
    ...services.map((s) => ({
      title: s.name,
      hint: s.tagline,
      href: `/services#${s.slug}`,
      group: "Services" as const,
      icon: s.icon,
    })),
    ...applications.map((a) => ({
      title: a.name,
      hint: a.short,
      href: `/applications#${a.slug}`,
      group: "Applications" as const,
      icon: a.icon,
    })),
    ...mainNav.map((n) => ({ title: n.label, hint: "Page", href: n.href, group: "Pages" as const, icon: "arrowRight" as const })),
    { title: "Demander un devis", hint: "Réponse rapide de nos équipes", href: "/devis", group: "Pages", icon: "file" },
  ];
  return entries.map((e) => ({ ...e, haystack: normalize(`${e.title} ${e.hint} ${e.group}`) }));
}

const index = buildIndex();

const suggestions = ["gaine", "caisson double flux", "hotte", "diffuseur", "calorifugeage"];

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return index.filter((e) => e.group === "Gammes" || e.group === "Pages").slice(0, 9);
    return index.filter((e) => terms.every((t) => e.haystack.includes(t))).slice(0, 12);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const go = (href: string) => {
    onClose();
    setQuery("");
    router.push(href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active].href);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-ink-950/60 px-4 pt-[10vh] backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Rechercher sur le site"
        className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-ink-900/10"
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-5">
          <Icon name="search" className="text-slate-400" />
          <label htmlFor="site-search" className="sr-only">
            Rechercher un produit, un service ou une page
          </label>
          <input
            ref={inputRef}
            id="site-search"
            type="search"
            autoComplete="off"
            placeholder="Rechercher un produit, un service…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `search-option-${active}` : undefined}
            className="h-16 flex-1 bg-transparent text-base text-ink-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-50"
          >
            Échap
          </button>
        </div>

        {!query && (
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 px-5 py-3 text-sm">
            <span className="text-slate-500">Suggestions :</span>
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 transition hover:bg-brand-50 hover:text-brand-700"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <ul id="search-results" ref={listRef} role="listbox" className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-4 py-10 text-center text-slate-500">
              Aucun résultat pour « {query} ».{" "}
              <button type="button" onClick={() => go("/devis")} className="font-semibold text-brand-600 underline">
                Demandez-nous directement
              </button>
            </li>
          )}
          {results.map((r, i) => (
            <li
              key={r.href + r.title}
              id={`search-option-${i}`}
              data-index={i}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(r.href)}
              className={`flex cursor-pointer items-center gap-4 rounded-xl px-3 py-2.5 transition-colors ${
                i === active ? "bg-brand-50" : ""
              }`}
            >
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
                {r.image ? (
                  <Image src={r.image} alt="" fill sizes="48px" className="object-contain p-1" />
                ) : (
                  <Icon name={r.icon ?? "box"} className="text-brand-600" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-ink-900">{r.title}</span>
                <span className="block truncate text-sm text-slate-500">{r.hint}</span>
              </span>
              <span className="hidden rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 sm:inline">
                {r.group}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-2.5 text-xs text-slate-500">
          <span>↑ ↓ pour naviguer · Entrée pour ouvrir</span>
          <span>{products.length} produits référencés</span>
        </div>
      </div>
    </div>
  );
}
