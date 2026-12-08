import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SectionNav } from "@/components/section-nav";
import { ButtonLink, CtaBand, PageHero } from "@/components/ui";
import { applications } from "@/lib/content";
import { getCategory } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Applications",
  description:
    "Industrie, résidentiel, tertiaire, santé, restauration, climatisation : découvrez les solutions de ventilation VENTIMETAUX adaptées à chaque espace.",
};

/** Libellés courts pour le sommaire collant. */
const shortLabels: Record<string, string> = {
  industrie: "Industrie",
  residentiel: "Résidentiel",
  tertiaire: "Tertiaire",
  "sante-et-etablissements-publics": "Santé",
  restauration: "Restauration",
  climatisation: "Climatisation",
};

/** Associe un produit recommandé à sa gamme du catalogue (lien direct). */
function categoryFor(product: string) {
  const p = product.toLowerCase();
  if (p.includes("hotte")) return "hottes-de-cuisine";
  if (p.includes("caisson")) return "caissons-de-ventilation";
  if (p.includes("grille") || p.includes("diffuseur")) return "grilles-et-diffuseurs";
  if (p.includes("support")) return "supports-metalliques";
  if (p.includes("gaine") || p.includes("pièce") || p.includes("réseau") || p.includes("registre")) return "gaines-et-accessoires";
  return undefined;
}

const roles = [
  { icon: "wind", label: "Acheminer l'air" },
  { icon: "layers", label: "Répartir le débit" },
  { icon: "shield", label: "Filtrer" },
  { icon: "zap", label: "Renouveler" },
  { icon: "arrowUpRight", label: "Extraire" },
  { icon: "building", label: "Protéger les équipements" },
] as const;

const total = String(applications.length).padStart(2, "0");

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Applications"
        title="Des solutions pensées pour chaque espace"
        intro="Qualité de l'air, confort thermique, sécurité incendie et performance énergétique : nous vous accompagnons dans tous les types de bâtiments."
        crumbs={[{ label: "Applications" }]}
        image="/images/applications/hero.webp"
      >
        <ul className="mt-10 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:max-w-4xl">
          {applications.map((a) => (
            <li key={a.slug}>
              <a
                href={`#${a.slug}`}
                className="group flex h-full flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-2 py-4 text-center text-xs font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 sm:text-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-brand-200 transition group-hover:bg-accent-500 group-hover:text-white">
                  <Icon name={a.icon} size={20} />
                </span>
                {shortLabels[a.slug] ?? a.name}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <SectionNav
        label="Sommaire des applications"
        items={applications.map((a) => ({ id: a.slug, label: shortLabels[a.slug] ?? a.name, icon: a.icon }))}
      />

      <section className="py-16 lg:py-24">
        <div className="container-page space-y-20 lg:space-y-28">
          {applications.map((a, i) => {
            const diagram = a.slug === "residentiel";
            return (
              <article
                key={a.slug}
                id={a.slug}
                aria-labelledby={`${a.slug}-titre`}
                className="grid scroll-mt-36 items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <div data-reveal className={`group relative ${i % 2 ? "lg:order-2" : ""}`}>
                  <div
                    className={`relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_30px_70px_-30px_rgb(10_26_53/0.5)] ${
                      diagram ? "bg-white ring-1 ring-slate-200" : ""
                    }`}
                  >
                    <Image
                      src={a.image}
                      alt={
                        diagram
                          ? "Schéma d'une ventilation mécanique dans une maison : insufflation dans les chambres et le séjour, extraction dans la cuisine, la salle de bain et les WC"
                          : `Ventilation – ${a.name}`
                      }
                      fill
                      sizes="(min-width: 1024px) 40rem, 100vw"
                      className={diagram ? "object-contain p-4" : "object-cover transition-transform duration-700 group-hover:scale-105"}
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-ink-900 shadow-md">
                      {String(i + 1).padStart(2, "0")} / {total}
                    </span>
                  </div>
                  <span
                    className={`absolute -bottom-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-500 text-white shadow-xl shadow-accent-500/30 ${
                      i % 2 ? "-left-3 lg:-left-6" : "-right-3 lg:-right-6"
                    }`}
                  >
                    <Icon name={a.icon} size={28} />
                  </span>
                </div>

                <div data-reveal>
                  <p className="text-sm font-extrabold uppercase tracking-widest text-brand-600">Application</p>
                  <h2 id={`${a.slug}-titre`} className="mt-2 text-3xl font-extrabold text-ink-950 sm:text-4xl">
                    {a.name}
                  </h2>
                  <p className="mt-2 text-lg font-semibold text-slate-700">{a.short}</p>
                  <p className="mt-5 max-w-prose text-lg leading-relaxed text-slate-600">{a.description}</p>

                  <div className="mt-8 rounded-2xl bg-surface p-5 ring-1 ring-slate-200">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Produits recommandés</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {a.products.map((p) => {
                        const cat = categoryFor(p);
                        const chip =
                          "inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-700 ring-1 ring-brand-100";
                        return (
                          <li key={p}>
                            {cat ? (
                              <Link
                                href={`/produits/${cat}`}
                                title={`Voir la gamme ${getCategory(cat)?.name ?? ""}`}
                                className={`${chip} transition hover:bg-brand-600 hover:text-white hover:ring-brand-600`}
                              >
                                {p} <Icon name="arrowUpRight" size={14} />
                              </Link>
                            ) : (
                              <span className={chip}>
                                <Icon name="check" size={14} /> {p}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href={`/devis?produit=${encodeURIComponent(`Projet – ${a.name}`)}`} icon="arrowRight">
                      Étudier mon projet
                    </ButtonLink>
                    <ButtonLink
                      href={whatsappLink(`Bonjour VENTIMETAUX, j'ai un projet de ventilation (${a.name}) et je souhaite être conseillé.`)}
                      variant="outline"
                    >
                      Être conseillé
                    </ButtonLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Rôle des produits */}
      <section className="pb-6">
        <div className="container-page">
          <div data-reveal className="rounded-3xl bg-ink-950 bg-blueprint px-6 py-12 text-center text-white sm:px-12">
            <p className="mx-auto max-w-2xl text-2xl font-bold leading-snug sm:text-3xl">
              Chaque produit joue un rôle précis dans votre réseau d&apos;air
            </p>
            <ul className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {roles.map((r) => (
                <li
                  key={r.label}
                  className="flex flex-col items-center gap-2 rounded-2xl bg-white/5 px-3 py-4 text-sm font-semibold ring-1 ring-white/10"
                >
                  <Icon name={r.icon} size={22} className="text-brand-300" />
                  {r.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
