import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { CtaBand, PageHero } from "@/components/ui";
import { categories, productsOf } from "@/lib/products";

export const metadata: Metadata = {
  title: "Nos produits",
  description:
    "Gaines et accessoires, caissons de ventilation, grilles et diffuseurs, hottes de cuisine et supports métalliques fabriqués par VENTIMETAUX au Cameroun.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Ce que nous fabriquons"
        title="Découvrez notre gamme de produits"
        intro="Cinq familles de produits conçues et fabriquées dans notre usine de Douala, pour des réseaux de ventilation fiables, étanches et durables."
        crumbs={[{ label: "Produits" }]}
        image="/images/hero-accueil.webp"
        imagePosition="80% 40%"
      >
        <ul className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                href={`#${c.slug}`}
                className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur transition hover:border-white/40 hover:text-white"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="py-20 lg:py-24">
        <div className="container-page space-y-8">
          {categories.map((c, i) => {
            const items = productsOf(c.slug);
            return (
              <article
                key={c.slug}
                id={c.slug}
                data-reveal
                className="group grid overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200 transition-shadow duration-300 hover:shadow-[0_30px_60px_-30px_rgb(10_26_53/0.4)] lg:grid-cols-2"
              >
                <div className={`relative min-h-72 bg-gradient-to-br from-slate-50 to-slate-100 ${i % 2 ? "lg:order-2" : ""}`}>
                  <div className="absolute inset-0 bg-blueprint-light" aria-hidden="true" />
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(min-width: 1024px) 40rem, 100vw"
                    className="object-contain p-8 mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-6 top-6 rounded-full bg-ink-950 px-3 py-1 text-xs font-bold text-white">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-col p-8 sm:p-10 lg:p-12">
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-600">{items.length} références</p>
                  <h2 className="mt-2 text-3xl font-extrabold text-ink-950">{c.name}</h2>
                  <p className="mt-4 leading-relaxed text-slate-600">{c.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.highlights.map((h) => (
                      <li key={h} className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700">
                        <Icon name="check" size={14} /> {h}
                      </li>
                    ))}
                  </ul>
                  {c.subcategories && (
                    <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                      {c.subcategories.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/produits/${c.slug}?type=${s.slug}`}
                            className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-ink-800 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                          >
                            {s.name}
                            <Icon name="chevronRight" size={16} />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto pt-8">
                    <Link
                      href={`/produits/${c.slug}`}
                      className="inline-flex h-12 items-center gap-2 rounded-xl bg-ink-900 px-6 font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-700"
                    >
                      Voir les produits <Icon name="arrowRight" size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand title="Vous ne trouvez pas la pièce qu'il vous faut ?" text="Nous fabriquons aussi des pièces spéciales à partir de vos plans ou de vos croquis. Décrivez-nous votre besoin." />
    </>
  );
}
