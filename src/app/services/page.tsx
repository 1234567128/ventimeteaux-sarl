import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/icons";
import { SectionNav } from "@/components/section-nav";
import { ButtonLink, CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { services } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Fabrication, études techniques, calorifugeage, nettoyage des conduits, flocage coupe-feu, location d'échafaudages et d'outils : les services VENTIMETAUX.",
};

/** Libellés courts pour le sommaire collant. */
const shortLabels: Record<string, string> = {
  fabrication: "Fabrication",
  "etudes-techniques": "Études",
  calorifugeage: "Calorifugeage",
  "nettoyage-des-conduits": "Nettoyage",
  "flocage-coupe-feu": "Flocage",
  "location-echafaudages": "Échafaudages",
  "location-outils": "Outils",
};

const total = String(services.length).padStart(2, "0");

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Ce que nous proposons"
        title="Des solutions professionnelles adaptées à vos besoins"
        intro="Au-delà de la fabrication, nos équipes interviennent à chaque étape de la vie de vos installations : conception, isolation, entretien, protection incendie et équipement de chantier."
        crumbs={[{ label: "Services" }]}
        image="/images/services/hero.webp"
        imagePosition="80% center"
      >
        <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 backdrop-blur">
          {[
            { k: "Services complémentaires", v: String(services.length) },
            { k: "Interlocuteur unique", v: "1" },
            { k: "Site de fabrication", v: "Japoma" },
          ].map((f) => (
            <div key={f.k} className="flex flex-col bg-ink-950/40 px-4 py-4 sm:px-6">
              <dt className="order-2 text-xs font-medium text-slate-300 sm:text-sm">{f.k}</dt>
              <dd className="text-2xl font-extrabold sm:text-3xl">{f.v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* Vue d'ensemble : on repère son besoin en un coup d'œil */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Vue d'ensemble"
            title="Un seul partenaire, de l'étude à l'entretien"
            intro="Choisissez un service pour accéder directement à sa fiche détaillée."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => {
              const featured = i === 0;
              return (
                <li key={s.slug} data-reveal className={featured ? "sm:col-span-2" : ""}>
                  <a
                    href={`#${s.slug}`}
                    className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 ring-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgb(10_26_53/0.45)] ${
                      featured
                        ? "isolate min-h-64 justify-end bg-ink-950 text-white ring-ink-900"
                        : "bg-white ring-slate-200 hover:ring-brand-200"
                    }`}
                  >
                    {featured && (
                      <>
                        <Image
                          src="/images/hero-accueil.webp"
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 40rem, 100vw"
                          className="-z-10 object-cover object-[70%_60%] opacity-60 transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent" />
                      </>
                    )}
                    <span className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                          featured ? "bg-accent-500 text-white" : "bg-brand-50 text-brand-600 ring-1 ring-brand-100"
                        }`}
                      >
                        <Icon name={s.icon} size={20} />
                      </span>
                      <span className={`text-sm font-extrabold ${featured ? "text-white/50" : "text-slate-300"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <span className={`mt-5 block font-bold ${featured ? "text-2xl sm:text-3xl" : "text-lg text-ink-950"}`}>{s.name}</span>
                    <span className={`mt-1.5 block text-sm leading-relaxed ${featured ? "max-w-md text-slate-200" : "text-slate-600"}`}>
                      {s.tagline}
                    </span>
                    <span
                      className={`mt-4 inline-flex items-center gap-1.5 text-sm font-bold ${featured ? "text-white" : "text-brand-600"}`}
                    >
                      Voir le détail
                      <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <SectionNav label="Sommaire des services" items={services.map((s) => ({ id: s.slug, label: shortLabels[s.slug] ?? s.name, icon: s.icon }))} />

      {/* Fiches détaillées */}
      <section className="py-16 lg:py-24">
        <div className="container-page space-y-10">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              aria-labelledby={`${s.slug}-titre`}
              className="group grid scroll-mt-36 overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200 transition-shadow duration-300 hover:shadow-[0_30px_70px_-35px_rgb(10_26_53/0.4)] lg:grid-cols-[1fr_1.1fr]"
            >
              <div className={`relative min-h-72 overflow-hidden ${s.slug === "fabrication" ? "bg-slate-50" : ""} ${i % 2 ? "lg:order-2" : ""}`}>
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  sizes="(min-width: 1024px) 38rem, 100vw"
                  className={`transition-transform duration-700 group-hover:scale-105 ${
                    s.slug === "fabrication" ? "object-contain p-8 mix-blend-multiply" : "object-cover"
                  }`}
                />
                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-ink-900 shadow-md">
                  {String(i + 1).padStart(2, "0")} / {total}
                </span>
              </div>
              <div className="flex flex-col p-7 sm:p-10 lg:p-12">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <Icon name={s.icon} size={22} />
                </span>
                <h2 id={`${s.slug}-titre`} className="mt-6 text-2xl font-extrabold text-ink-950 sm:text-3xl">
                  {s.name}
                </h2>
                <p className="mt-2 text-lg font-semibold text-brand-700">{s.tagline}</p>
                <p className="mt-4 max-w-prose leading-relaxed text-slate-600">{s.description}</p>
                <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-6">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 font-medium text-ink-800">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-600">
                        <Icon name="check" size={13} strokeWidth={2.5} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
                  <ButtonLink href={`/devis?produit=${encodeURIComponent(s.name)}`} icon="arrowRight">
                    Demander un devis
                  </ButtonLink>
                  <ButtonLink
                    href={whatsappLink(`Bonjour VENTIMETAUX, je suis intéressé(e) par votre service : ${s.name}.`)}
                    variant="outline"
                  >
                    Poser une question
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand title="Un chantier à préparer ?" text="Étude, fourniture, isolation, entretien : confiez-nous votre projet de A à Z et gagnez du temps." />
    </>
  );
}
