import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryBrowser, CategoryView } from "@/components/category-browser";
import { Icon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { CtaBand, PageHero } from "@/components/ui";
import { categories, getCategory, productsOf } from "@/lib/products";

export function generateStaticParams() {
  return categories.map((c) => ({ categorie: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produits/[categorie]">): Promise<Metadata> {
  const { categorie } = await params;
  const c = getCategory(categorie);
  if (!c) return {};
  return { title: c.name, description: c.short + " " + c.description.slice(0, 120) };
}

/** Photo d'ambiance du bandeau, par gamme. */
const heroImages: Record<string, { src: string; position?: string }> = {
  "gaines-et-accessoires": { src: "/images/hero-accueil.webp", position: "80% 40%" },
  "caissons-de-ventilation": { src: "/images/applications/climatisation.webp", position: "center 30%" },
  "grilles-et-diffuseurs": { src: "/images/applications/tertiaire.webp", position: "center 20%" },
  "hottes-de-cuisine": { src: "/images/applications/restauration.webp", position: "center 40%" },
  "supports-metalliques": { src: "/images/applications/industrie.webp", position: "center 60%" },
};

export default function Page({ params }: PageProps<"/produits/[categorie]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Chargement" className="animate-pulse">
      <div className="h-80 bg-ink-950" />
      <div className="container-page grid gap-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-80 rounded-2xl bg-slate-100" />
        ))}
      </div>
    </div>
  );
}

async function CategoryContent({ params }: Pick<PageProps<"/produits/[categorie]">, "params">) {
  const { categorie } = await params;
  const category = getCategory(categorie);
  if (!category) notFound();
  const items = productsOf(category.slug);
  const others = categories.filter((c) => c.slug !== category.slug);

  return (
    <>
      <PageHero
        eyebrow={`${items.length} références`}
        title={category.name}
        intro={category.description}
        crumbs={[{ href: "/produits", label: "Produits" }, { label: category.name }]}
        image={heroImages[category.slug]?.src}
        imagePosition={heroImages[category.slug]?.position}
      >
        <ul className="mt-8 flex flex-wrap gap-3">
          {category.highlights.map((h) => (
            <li key={h} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200">
              <Icon name="checkCircle" size={16} className="text-brand-300" />
              {h}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="py-14 lg:py-20">
        <div className="container-page">
          {category.subcategories ? (
            <Suspense
              fallback={
                <CategoryView
                  categorySlug={category.slug}
                  subcategories={category.subcategories}
                  products={items}
                  active={category.subcategories[0].slug}
                />
              }
            >
              <CategoryBrowser categorySlug={category.slug} subcategories={category.subcategories} products={items} />
            </Suspense>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p, i) => (
                <li key={p.slug} className="flex [&>article]:w-full">
                  <ProductCard product={p} index={i} />
                </li>
              ))}
            </ul>
          )}

          <div className="mt-14 flex flex-col items-start gap-5 rounded-2xl bg-brand-50 p-6 ring-1 ring-brand-100 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 ring-1 ring-brand-100">
                <Icon name="ruler" size={22} />
              </span>
              <div>
                <p className="text-lg font-bold text-ink-950">Besoin de dimensions spécifiques ?</p>
                <p className="text-slate-600">Toutes nos pièces peuvent être fabriquées sur mesure à partir de vos plans.</p>
              </div>
            </div>
            <Link
              href={`/devis?gamme=${category.slug}`}
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-accent-500 px-5 font-bold text-white transition hover:bg-accent-600"
            >
              Demander un devis <Icon name="arrowRight" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-20" aria-labelledby="autres-gammes">
        <div className="container-page">
          <h2 id="autres-gammes" className="text-2xl font-extrabold text-ink-950">
            Découvrez nos autres gammes
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/produits/${c.slug}`}
                  className="group flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-lg hover:ring-brand-200"
                >
                  <span className="relative h-16 w-20 shrink-0">
                    <Image src={c.image} alt="" fill sizes="80px" className="object-contain" />
                  </span>
                  <span className="font-bold leading-snug text-ink-900 group-hover:text-brand-700">{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
