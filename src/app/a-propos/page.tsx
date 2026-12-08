import type { Metadata } from "next";
import Image from "next/image";
import { FactoryVideo } from "@/components/factory-video";
import { Icon } from "@/components/icons";
import { LogoMarquee } from "@/components/logo-marquee";
import { CtaBand, Eyebrow, PageHero, SectionHeading } from "@/components/ui";
import { clients, stats, values } from "@/lib/content";
import { categories } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Fondée en 2022 à Douala, VENTIMETAUX SARL conçoit et fabrique des solutions de ventilation et de désenfumage pour les professionnels du bâtiment et de l'industrie au Cameroun et en Afrique centrale.",
};

const timeline = [
  { year: "2022", title: "Création de VENTIMETAUX", text: "Une équipe d'experts de la ventilation fonde l'entreprise à Douala." },
  { year: "Usine", title: "Atelier de Japoma", text: "Machines de précision et chaîne automatisée pour gaines, caissons et hottes." },
  { year: "Réseau", title: "Douala et Yaoundé", text: "Deux agences pour accueillir professionnels et particuliers au plus près." },
  { year: "Demain", title: "L'Afrique centrale", text: "Accompagner les acteurs du génie climatique dans toute la région." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Qui sommes-nous ?"
        title="Notre histoire, notre métier"
        intro="VENTIMETAUX SARL est née d'une passion pour l'ingénierie aéraulique. Nous concevons et fabriquons des solutions de ventilation fiables pour les professionnels du bâtiment, de l'industrie et des grandes infrastructures."
        crumbs={[{ label: "À propos" }]}
        image="/images/a-propos/hero.webp"
        imagePosition="70% 40%"
      >
        <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 backdrop-blur sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col bg-ink-950/40 px-4 py-4 sm:px-5">
              <dt className="order-2 text-xs font-medium leading-snug text-slate-300 sm:text-sm">{s.label}</dt>
              <dd className="text-2xl font-extrabold sm:text-3xl">
                {s.value}
                {s.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* Présentation */}
      <section className="py-20 lg:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading eyebrow="VENTIMETAUX SARL" title="Au service des professionnels de la ventilation" />
            <div data-reveal className="mt-6 space-y-5 text-lg leading-relaxed text-slate-600">
              <p>
                Fondée en {site.founded}, VENTIMETAUX s&apos;est imposée comme un acteur de référence de la ventilation
                et du désenfumage au Cameroun et en Afrique centrale. Spécialistes de la conception et de la fabrication
                sur mesure d&apos;accessoires aérauliques, nous apportons des solutions techniques fiables et
                performantes.
              </p>
              <p>
                Dans nos ateliers, nous transformons l&apos;acier et l&apos;aluminium en une gamme complète de produits
                haute performance. Notre expertise s&apos;étend au calorifugeage, au nettoyage des conduits, au flocage
                coupe-feu et à la location d&apos;échafaudages et d&apos;outils.
              </p>
              <p>
                Avec une équipe forte de plus de 25 ans d&apos;expérience cumulée, des équipements automatisés et un
                engagement constant pour la qualité, nous sommes un partenaire fiable pour tous vos projets.
              </p>
            </div>
          </div>
          <div data-reveal className="relative">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink-950 bg-blueprint p-10 text-center text-white shadow-2xl">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-600/40 blur-3xl" aria-hidden="true" />
              <div className="relative mx-auto w-fit rounded-3xl bg-white px-8 py-5 shadow-xl">
                <Image src="/images/logo-ventimetaux.webp" alt="Logo VENTIMETAUX SARL" width={270} height={160} className="h-24 w-auto" />
              </div>
              <p className="relative mt-6 text-lg italic text-slate-300">« {site.tagline} »</p>
              <ul className="relative mt-8 grid grid-cols-2 gap-3 text-left text-sm">
                {categories.map((c) => (
                  <li key={c.slug} className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10">
                    <Icon name="check" size={14} className="shrink-0 text-brand-300" />
                    {c.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="relative isolate overflow-hidden bg-ink-950 py-20 text-white lg:py-28">
        <div className="absolute inset-0 -z-10 bg-blueprint" aria-hidden="true" />
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div data-reveal>
            <Eyebrow tone="light">Notre mission</Eyebrow>
            <blockquote className="mt-6 text-2xl font-bold leading-snug sm:text-3xl">
              <span className="text-accent-400">«</span> Accompagner les acteurs du génie climatique et de la sécurité
              incendie dans la réussite de leurs chantiers. En produisant localement et avec une précision rigoureuse,
              nous garantissons une livraison à temps pour respecter vos délais. <span className="text-accent-400">»</span>
            </blockquote>
          </div>
          <div data-reveal>
            <FactoryVideo />
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-20 lg:py-28">
        <div className="container-page">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Nos valeurs"
                title="Ce qui nous tient à cœur"
                intro="Six engagements qui guident chacune de nos fabrications, de l'atelier jusqu'à votre chantier."
              />
              <figure data-reveal className="mt-8 rounded-[2rem] bg-gradient-to-b from-surface to-white p-6 ring-1 ring-slate-200 sm:p-8">
                <Image
                  src="/images/a-propos/valeurs.webp"
                  alt="Les valeurs de VENTIMETAUX : qualité, professionnalisme, précision, sécurité, rigueur et fiabilité"
                  width={1000}
                  height={640}
                  sizes="(min-width: 1024px) 32rem, 90vw"
                  className="mx-auto h-auto w-full"
                />
              </figure>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {values.map((v, i) => (
                <li
                  key={v.title}
                  data-reveal
                  className="group relative overflow-hidden rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-brand-200"
                >
                  <span aria-hidden="true" className="absolute right-5 top-4 text-3xl font-extrabold text-slate-100">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition group-hover:bg-brand-600 group-hover:text-white">
                    <Icon name={v.icon} size={22} />
                  </span>
                  <h3 className="relative mt-5 text-lg font-bold text-ink-950">{v.title}</h3>
                  <p className="relative mt-2 leading-relaxed text-slate-600">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Parcours */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Notre parcours" title="Une croissance au service de nos clients" />
          {/* Frise : verticale sur mobile, horizontale sur grand écran */}
          <ol className="relative mt-14 grid gap-8 border-l-2 border-dashed border-brand-200 pl-8 lg:grid-cols-4 lg:gap-6 lg:border-l-0 lg:border-t-2 lg:pl-0 lg:pt-10">
            {timeline.map((t, i) => (
              <li key={t.title} data-reveal className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[2.6rem] top-1 flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-surface lg:-top-[3.1rem] lg:left-0 ${
                    i === timeline.length - 1 ? "bg-accent-500" : "bg-brand-600"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:shadow-lg">
                  <span className="text-sm font-extrabold uppercase tracking-widest text-accent-500">{t.year}</span>
                  <h3 className="mt-2 text-lg font-bold text-ink-950">{t.title}</h3>
                  <p className="mt-2 text-slate-600">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Clients */}
      <section aria-labelledby="clients-titre" className="border-b border-slate-100 py-14">
        <div className="container-page flex flex-col items-center gap-6 lg:flex-row lg:gap-10">
          <h2 id="clients-titre" className="shrink-0 text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-500 lg:text-left">
            Ils nous font
            <br className="hidden lg:block" /> confiance
          </h2>
          <LogoMarquee items={clients} />
        </div>
      </section>

      {/* Localisation */}
      <section className="py-20 lg:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src="/images/hero-accueil.webp"
              alt="Fabrication d'une gaine spiralée dans l'usine VENTIMETAUX de Douala-Japoma"
              fill
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-ink-900 shadow-md">
              <Icon name="factory" size={14} className="text-accent-500" /> Usine de Douala-Japoma
            </span>
          </div>
          <div>
            <SectionHeading eyebrow="Notre localisation" title="Une usine et deux agences pour vous servir" />
            <ul data-reveal className="mt-8 space-y-4">
              {site.locations.map((l) => (
                <li key={l.id} className="flex gap-4 rounded-2xl bg-surface p-5">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${l.id === "usine" ? "bg-accent-500" : "bg-brand-600"} text-white`}>
                    <Icon name={l.id === "usine" ? "factory" : "building"} size={20} />
                  </span>
                  <span>
                    <span className="block font-bold text-ink-950">
                      {l.kind} · {l.city}
                    </span>
                    <span className="text-slate-600">
                      {l.area}, {l.address.charAt(0).toLowerCase() + l.address.slice(1)}
                    </span>
                  </span>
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
