"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./icons";

const slides = [
  "Solution de ventilation sur mesure pour professionnels",
  "Gaines, caissons et hottes fabriqués dans notre usine de Douala",
  "De la conception à l'installation de vos réseaux d'air",
];

const sectors = [
  { slug: "industrie", title: "L'industrie", image: "/images/accueil/industrie.webp" },
  { slug: "residentiel", title: "Le résidentiel", image: "/images/accueil/residentiel.webp" },
  { slug: "tertiaire", title: "Le tertiaire", image: "/images/accueil/tertiaire.webp" },
];

const DELAY = 6000;

/** Première section de l'accueil, fidèle à la maquette : recherche, titre, secteurs, points et bouton produits. */
export function HomeHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % slides.length), DELAY);
    return () => window.clearTimeout(t);
  }, [active, paused]);

  return (
    <section
      aria-label="Présentation"
      className="relative isolate overflow-hidden bg-ink-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Image de fond (usine) */}
      <Image
        src="/images/hero-accueil.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 animate-kenburns object-cover object-[60%_30%]"
      />
      <div className="absolute inset-0 -z-10 bg-ink-950/35" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink-950/80 to-transparent" aria-hidden="true" />

      <div className="container-page flex flex-col items-center pb-28 pt-6 sm:pb-32 sm:pt-7">
        {/* Barre de recherche */}
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("vm:open-search"))}
          aria-label="Rechercher un produit, une gamme ou une page"
          className="group flex h-12 w-full max-w-xl overflow-hidden rounded-md bg-white text-left shadow-lg ring-1 ring-black/5 transition hover:ring-brand-300"
        >
          <span className="flex flex-1 items-center px-4 text-[0.95rem] text-slate-500">Rechercher</span>
          <span className="flex w-14 items-center justify-center bg-slate-200 text-slate-600 transition group-hover:bg-brand-600 group-hover:text-white">
            <Icon name="search" size={22} strokeWidth={2.2} />
          </span>
        </button>

        {/* Titre */}
        <h1 className="sr-only">VENTIMETAUX : {slides[0]}</h1>
        <div
          aria-hidden="true"
          className="relative mt-8 grid w-full max-w-5xl place-items-center bg-ink-950/45 px-4 py-5 backdrop-blur-[2px] sm:mt-10 sm:px-8 sm:py-6"
        >
          {slides.map((s, i) => (
            <p
              key={s}
              className={`col-start-1 row-start-1 max-w-4xl text-center text-[1.6rem] font-extrabold uppercase leading-tight tracking-wide text-white transition-all duration-700 [text-shadow:0_2px_12px_rgb(0_0_0/0.45)] sm:text-4xl lg:text-[2.85rem] ${
                i === active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              {s}
            </p>
          ))}
        </div>

        {/* Secteurs */}
        <ul className="mt-10 flex w-full max-w-5xl snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
          {sectors.map((s) => (
            <li key={s.slug} className="w-[82%] shrink-0 snap-center md:w-auto">
              <Link
                href={`/applications#${s.slug}`}
                className="group relative isolate flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-lg p-4 shadow-2xl ring-1 ring-white/40 sm:p-5"
              >
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 22rem, 82vw"
                  className="-z-10 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-950/75 via-ink-950/20 to-ink-950/45 transition group-hover:from-ink-950/85" />
                <span>
                  <span className="block text-[0.7rem] font-bold uppercase tracking-wider text-white/90">
                    Nous vous accompagnons dans…
                  </span>
                  <span className="mt-1 block text-2xl font-extrabold uppercase tracking-wide sm:text-[1.7rem]">{s.title}</span>
                </span>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/80 bg-ink-950/30 px-3.5 py-1.5 text-[0.7rem] font-bold uppercase tracking-wider backdrop-blur-sm transition group-hover:border-accent-500 group-hover:bg-accent-500">
                  En savoir plus
                  <Icon name="arrowRight" size={13} className="-ml-0.5 w-0 opacity-0 transition-all group-hover:ml-0 group-hover:w-[13px] group-hover:opacity-100" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Points du diaporama */}
        <div className="mt-6 flex items-center gap-1" role="group" aria-label="Choisir le message affiché">
          {slides.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Message ${i + 1} sur ${slides.length}`}
              aria-pressed={i === active}
              className="flex h-8 w-8 items-center justify-center"
            >
              <span
                className={`block h-3.5 w-3.5 rounded-full shadow transition-all duration-300 ${
                  i === active ? "scale-110 bg-accent-500" : "bg-white hover:bg-brand-200"
                }`}
              />
            </button>
          ))}
        </div>

        <Link
          href="/produits"
          className="mt-3 inline-flex h-11 items-center gap-2 rounded-full border-2 border-white/90 bg-ink-950/40 px-7 text-sm font-bold uppercase tracking-wider backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-ink-950"
        >
          Découvrez nos produits
        </Link>
      </div>
    </section>
  );
}
