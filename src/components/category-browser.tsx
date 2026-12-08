"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Product, Subcategory } from "@/lib/products";
import { ProductCard } from "./product-card";

type Props = { categorySlug: string; subcategories: Subcategory[]; products: Product[] };

/** Lit l'onglet actif dans l'URL (?type=…) pour permettre les liens directs. */
export function CategoryBrowser(props: Props) {
  const type = useSearchParams().get("type");
  const active = props.subcategories.some((s) => s.slug === type) ? type! : props.subcategories[0].slug;
  return <CategoryView {...props} active={active} />;
}

export function CategoryView({ categorySlug, subcategories, products, active }: Props & { active: string }) {
  const current = subcategories.find((s) => s.slug === active)!;
  const items = products.filter((p) => p.subcategory === active);

  return (
    <div>
      <div className="sticky top-[4.5rem] z-30 -mx-5 border-b border-slate-200 bg-white/90 px-5 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border sm:px-2">
        <nav aria-label="Types de produits" className="-mb-px flex gap-1 overflow-x-auto py-2">
          {subcategories.map((s) => {
            const count = products.filter((p) => p.subcategory === s.slug).length;
            const isActive = s.slug === active;
            return (
              <Link
                key={s.slug}
                href={`/produits/${categorySlug}?type=${s.slug}`}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-bold transition-colors ${
                  isActive ? "bg-ink-900 text-white shadow-md" : "text-slate-600 hover:bg-slate-100 hover:text-ink-900"
                }`}
              >
                {s.name}
                <span className={`rounded-full px-2 py-0.5 text-xs ${isActive ? "bg-white/15" : "bg-slate-100 text-slate-500"}`}>
                  {count}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      <p className="mt-8 text-lg text-slate-600" aria-live="polite">
        <span className="font-bold text-ink-900">{current.name}</span> — {current.description}
      </p>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p, i) => (
          <li key={p.slug} className="flex">
            <div className="flex w-full [&>article]:w-full">
              <ProductCard product={p} index={i} reveal={false} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
