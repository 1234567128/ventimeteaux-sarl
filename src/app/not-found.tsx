import { ButtonLink } from "@/components/ui";
import { AirflowLines } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-ink-950 text-white">
      <div className="absolute inset-0 -z-10 bg-blueprint" aria-hidden="true" />
      <AirflowLines className="absolute inset-0 -z-10 h-full w-full" />
      <div className="container-page py-24 text-center">
        <p className="text-8xl font-extrabold text-transparent [-webkit-text-stroke:2px_rgb(138_174_243)] sm:text-9xl">404</p>
        <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">Cette page s&apos;est envolée…</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-slate-300">
          La page que vous cherchez n&apos;existe pas ou a été déplacée. Reprenez votre navigation ci-dessous.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" icon="arrowRight">
            Retour à l&apos;accueil
          </ButtonLink>
          <ButtonLink href="/produits" variant="ghostLight">
            Voir nos produits
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
