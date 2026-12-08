import Image from "next/image";
import Link from "next/link";
import { productHref, type Product } from "@/lib/products";
import { Icon } from "./icons";

export function ProductImage({ src, alt, sizes, priority }: { src?: string; alt: string; sizes: string; priority?: boolean }) {
  if (!src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
        <Icon name="image" size={32} />
        <span className="text-xs font-medium">Photo bientôt disponible</span>
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-contain p-6 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.07]"
    />
  );
}

export function ProductCard({ product, index = 0, reveal = true }: { product: Product; index?: number; reveal?: boolean }) {
  const chips = product.reference
    ? [product.reference]
    : product.category === "gaines-et-accessoires"
      ? ["Acier galvanisé", "Sur mesure"]
      : ["Sur demande"];

  return (
    <article
      data-reveal={reveal ? "" : undefined}
      style={{ ["--reveal-delay" as string]: `${(index % 4) * 70}ms` }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgb(10_26_53/0.35)] hover:ring-brand-200"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-white to-slate-50">
        <ProductImage src={product.image} alt={product.name} sizes="(min-width: 1280px) 22rem, (min-width: 640px) 45vw, 90vw" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {chips.map((c) => (
            <span key={c} className="rounded-full bg-white/90 px-2.5 py-1 text-[0.7rem] font-bold text-ink-800 shadow-sm ring-1 ring-slate-200 backdrop-blur">
              {c}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col border-t border-slate-100 p-5">
        <h3 className="text-lg font-bold leading-snug text-ink-950">
          <Link href={productHref(product)} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{product.summary}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-brand-600">
          Voir la fiche
          <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
