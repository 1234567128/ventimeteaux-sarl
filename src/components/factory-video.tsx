"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";
import { Icon } from "./icons";

/** Vidéo de l'usine : l'iframe YouTube n'est chargée qu'au clic (performance et vie privée). */
export function FactoryVideo() {
  const [playing, setPlaying] = useState(false);
  const id = site.youtubeVideoId;
  const fallback = "https://www.youtube.com/results?search_query=VENTIMETAUX+fabricant+de+gaines";

  if (playing && id) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-3xl bg-black shadow-2xl ring-1 ring-white/10">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title="VENTIMETAUX – Fabricant de gaines, caissons, hottes de cuisine et supports métalliques"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  const poster = (
    <>
      <Image
        src="/images/usine-video.webp"
        alt=""
        fill
        sizes="(min-width: 1024px) 50rem, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-ink-950/10 transition group-hover:bg-transparent" />
      <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent-500 text-white shadow-2xl shadow-accent-500/40 transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-accent-500/40 [animation-duration:2s]" />
        <Icon name="play" size={30} className="relative ml-1" />
      </span>
      <span className="absolute left-5 top-5 rounded-full bg-ink-950/70 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
        Visite de l&apos;usine · Douala-Japoma
      </span>
    </>
  );

  const cls =
    "group relative block aspect-video w-full overflow-hidden rounded-3xl bg-ink-900 shadow-2xl ring-1 ring-white/10";

  return id ? (
    <button type="button" onClick={() => setPlaying(true)} className={cls} aria-label="Lire la vidéo de présentation de l'usine">
      {poster}
    </button>
  ) : (
    <a href={fallback} target="_blank" rel="noopener noreferrer" className={cls} aria-label="Voir la vidéo de présentation de l'usine sur YouTube">
      {poster}
    </a>
  );
}
