import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "@/components/icons";
import { ProductCard, ProductImage } from "@/components/product-card";
import { Breadcrumbs, ButtonLink, CtaBand } from "@/components/ui";
import { getCategory, getProduct, products } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ categorie: p.category, produit: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produits/[categorie]/[produit]">): Promise<Metadata> {
  const { categorie, produit } = await params;
  const p = getProduct(categorie, produit);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    openGraph: p.image ? { images: [{ url: p.image, alt: p.name }] } : undefined,
  };
}

export default function Page({ params }: PageProps<"/produits/[categorie]/[produit]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProductContent params={params} />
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

async function ProductContent({ params }: Pick<PageProps<"/produits/[categorie]/[produit]">, "params">) {
  const { categorie, produit } = await params;
  const product = getProduct(categorie, produit);
  const category = getCategory(categorie);
  if (!product || !category) notFound();

  const sub = category.subcategories?.find((s) => s.slug === product.subcategory);
  const related = products
    .filter((p) => p.category === product.category && p.subcategory === product.subcategory && p.slug !== product.slug)
    .slice(0, 4);
  const quoteHref = `/devis?produit=${encodeURIComponent(product.slug)}&gamme=${product.category}`;
  const waMessage = `Bonjour VENTIMETAUX, je souhaite un devis pour : ${product.name}${product.reference ? ` (réf. ${product.reference})` : ""}.`;

  return (
    <>
      <section className="border-b border-slate-200 bg-surface">
        <div className="container-page py-5">
          <Breadcrumbs
            tone="dark"
            items={[
              { href: "/", label: "Accueil" },
              { href: "/produits", label: "Produits" },
              { href: `/produits/${category.slug}`, label: category.name },
              ...(sub ? [{ href: `/produits/${category.slug}?type=${sub.slug}`, label: sub.name }] : []),
              { label: product.name },
            ]}
          />
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* Visuel */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="group relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-b from-white to-slate-100 ring-1 ring-slate-200">
              <div className="absolute inset-0 bg-blueprint-light" aria-hidden="true" />
              <ProductImage src={product.image} alt={product.name} sizes="(min-width: 1024px) 40rem, 100vw" priority />
              <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-ink-800 shadow-sm ring-1 ring-slate-200">
                {sub?.name ?? category.name}
              </span>
            </div>
            <ul className="mt-4 grid grid-cols-3 gap-3 text-center text-xs font-semibold text-slate-600">
              {[
                { icon: "factory" as const, t: "Fabriqué à Douala" },
                { icon: "ruler" as const, t: "Sur mesure" },
                { icon: "truck" as const, t: "Livraison chantier" },
              ].map((b) => (
                <li key={b.t} className="flex flex-col items-center gap-2 rounded-xl bg-surface px-2 py-3">
                  <Icon name={b.icon} size={20} className="text-brand-600" />
                  {b.t}
                </li>
              ))}
            </ul>
          </div>

          {/* Informations */}
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-600">{category.name}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-ink-950 sm:text-5xl">{product.name}</h1>
            {product.reference && (
              <p className="mt-3 inline-flex rounded-lg bg-ink-900 px-3 py-1 font-mono text-sm font-semibold text-white">
                Réf. {product.reference}
              </p>
            )}
            <p className="mt-6 text-lg leading-relaxed text-slate-600">{product.summary}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={quoteHref} size="lg" icon="arrowRight">
                Demander un devis
              </ButtonLink>
              <ButtonLink href={whatsappLink(waMessage)} variant="whatsapp" size="lg">
                Commander sur WhatsApp
              </ButtonLink>
            </div>

            <div className="mt-10 space-y-8">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-ink-950">
                  <Icon name="file" size={20} className="text-brand-600" /> Spécifications techniques
                </h2>
                <dl className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-2xl ring-1 ring-slate-200">
                  {product.specs.map((s) => (
                    <div key={s.label} className="grid grid-cols-[minmax(0,10rem)_1fr] gap-4 bg-white px-5 py-3.5 sm:grid-cols-[13rem_1fr]">
                      <dt className="text-sm font-medium text-slate-500">{s.label}</dt>
                      <dd className="font-semibold text-ink-900">{s.value}</dd>
                    </div>
                  ))}
                  {product.onRequest?.map((label) => (
                    <div key={label} className="grid grid-cols-[minmax(0,10rem)_1fr] gap-4 bg-white px-5 py-3.5 sm:grid-cols-[13rem_1fr]">
                      <dt className="text-sm font-medium text-slate-500">{label}</dt>
                      <dd>
                        <Link href={quoteHref} className="font-semibold text-brand-600 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-600">
                          Sur demande
                        </Link>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl bg-surface p-6">
                  <h2 className="flex items-center gap-2 font-extrabold text-ink-950">
                    <Icon name="target" size={20} className="text-brand-600" /> Applications
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {product.uses.map((u) => (
                      <li key={u} className="flex gap-2.5 text-slate-700">
                        <Icon name="check" size={18} className="mt-0.5 shrink-0 text-brand-600" />
                        {u}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-surface p-6">
                  <h2 className="flex items-center gap-2 font-extrabold text-ink-950">
                    <Icon name="award" size={20} className="text-accent-500" /> Avantages
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {product.advantages.map((a) => (
                      <li key={a} className="flex gap-2.5 text-slate-700">
                        <Icon name="check" size={18} className="mt-0.5 shrink-0 text-accent-500" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-dashed border-slate-300 p-5">
                <Icon name="download" size={22} className="mt-0.5 shrink-0 text-slate-500" />
                <p className="text-sm text-slate-600">
                  <span className="font-semibold text-ink-900">Fiche technique complète</span> (dimensions, débits,
                  puissances) disponible sur simple demande.{" "}
                  <Link href={quoteHref} className="font-semibold text-brand-600 underline underline-offset-4">
                    La recevoir
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-surface py-16 lg:py-20" aria-labelledby="similaires">
          <div className="container-page">
            <div className="flex items-end justify-between gap-4">
              <h2 id="similaires" className="text-2xl font-extrabold text-ink-950 sm:text-3xl">
                Produits similaires
              </h2>
              <Link href={`/produits/${category.slug}${sub ? `?type=${sub.slug}` : ""}`} className="inline-flex items-center gap-1.5 font-bold text-brand-600">
                Tout voir <Icon name="arrowRight" size={16} />
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => (
                <li key={p.slug} className="flex [&>article]:w-full">
                  <ProductCard product={p} index={i} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
