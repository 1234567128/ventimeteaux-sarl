import Link from "next/link";
import { categories } from "@/lib/products";
import { mainNav, site } from "@/lib/site";
import { Icon } from "./icons";
import { Logo } from "./logo";
import { SocialLinks } from "./social-links";

export function Footer() {
  const catalogue = site.catalogueUrl || "/devis?demande=catalogue";
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-slate-300">
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" aria-hidden="true" />

      <div className="container-page relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-20">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm leading-relaxed text-slate-400">
            Créée en {site.founded}, VENTIMETAUX est un fabricant et grossiste de produits de ventilation et de
            désenfumage basé à Douala. Nous fournissons aux acteurs du génie climatique en Afrique centrale des
            produits de qualité.
          </p>
          <a
            href={catalogue}
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
          >
            <Icon name="download" size={17} />
            {site.catalogueUrl ? "Télécharger le catalogue" : "Demander le catalogue"}
          </a>
        </div>

        <nav aria-label="Nos produits">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Nos produits</h2>
          <ul className="mt-5 space-y-3">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/produits/${c.slug}`} className="transition hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Entreprise">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Entreprise</h2>
          <ul className="mt-5 space-y-3">
            {mainNav.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/devis" className="transition hover:text-white">
                Demander un devis
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Contact</h2>
          <ul className="mt-5 space-y-4">
            <li className="flex gap-3">
              <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-brand-300" />
              <span>
                <span className="block font-semibold text-white">Siège social</span>
                Douala, Akwa – Bessengue, immeuble Tout pour Moto
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" size={18} className="mt-0.5 shrink-0 text-brand-300" />
              <span className="flex flex-col">
                {site.phones.map((p) => (
                  <a key={p.href} href={`tel:${p.href}`} className="transition hover:text-white">
                    {p.label}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="mail" size={18} className="mt-0.5 shrink-0 text-brand-300" />
              <a href={`mailto:${site.email}`} className="break-all transition hover:text-white">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-sm text-slate-500 sm:flex-row">
          <p>
            © {site.copyrightYear} {site.legalName}. Tous droits réservés.
          </p>
          <SocialLinks className="text-slate-400" />
          <p className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            Fabriqué au Cameroun
          </p>
        </div>
      </div>
    </footer>
  );
}
