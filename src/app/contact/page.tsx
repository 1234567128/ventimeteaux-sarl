import type { Metadata } from "next";
import { ContactForm } from "@/components/forms";
import { Icon } from "@/components/icons";
import { ButtonLink, IconBadge, PageHero } from "@/components/ui";
import { mapEmbed, mapLink, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez VENTIMETAUX : agences de Douala (Akwa) et Yaoundé (Nkol-Eton), usine de Japoma. Téléphone, WhatsApp et e-mail.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contactez-nous"
        title="Une question, un projet ? Nous vous répondons rapidement."
        intro="Besoin d'un devis, d'un conseil technique ou d'informations sur nos services ? Écrivez-nous, appelez-nous ou passez nous voir."
        crumbs={[{ label: "Contact" }]}
        image="/images/accueil/industrie.webp"
        imagePosition="70% center"
      />

      <section className="relative -mt-10 pb-20">
        <div className="container-page grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-[0_30px_80px_-30px_rgb(10_26_53/0.35)] ring-1 ring-slate-200 sm:p-10">
            <h2 className="text-2xl font-extrabold text-ink-950">Envoyez-nous un message</h2>
            <p className="mb-8 mt-2 text-slate-600">
              Les champs marqués d&apos;un <span className="text-accent-500">*</span> sont obligatoires.
            </p>
            <ContactForm />
          </div>

          <aside className="space-y-5 lg:pt-10">
            <div className="rounded-3xl bg-ink-950 bg-blueprint p-7 text-white">
              <h2 className="text-lg font-extrabold">Nos coordonnées</h2>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-4">
                  <IconBadge name="phone" tone="light" />
                  <span className="flex flex-col">
                    <span className="text-sm text-slate-400">Appelez-nous</span>
                    {site.phones.map((p) => (
                      <a key={p.href} href={`tel:${p.href}`} className="font-bold hover:text-brand-200">
                        {p.label}
                      </a>
                    ))}
                  </span>
                </li>
                <li className="flex gap-4">
                  <IconBadge name="mail" tone="light" />
                  <span className="flex flex-col">
                    <span className="text-sm text-slate-400">Écrivez-nous</span>
                    <a href={`mailto:${site.email}`} className="break-all font-bold hover:text-brand-200">
                      {site.email}
                    </a>
                  </span>
                </li>
                <li className="flex gap-4">
                  <IconBadge name="factory" tone="light" />
                  <span className="flex flex-col">
                    <span className="text-sm text-slate-400">Venez nous voir</span>
                    <span className="font-bold">Usine : à 100 m du stade de Japoma, Douala</span>
                  </span>
                </li>
              </ul>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-accent-500 to-accent-700 p-7 text-white">
              <h2 className="text-lg font-extrabold">Besoin d&apos;un devis précis ?</h2>
              <p className="mt-2 text-accent-100">Utilisez notre formulaire dédié : dimensions, quantités, délais.</p>
              <ButtonLink href="/devis" variant="ghostLight" icon="arrowRight" className="mt-5 w-full">
                Demander un devis
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-surface py-20" aria-labelledby="implantations">
        <div className="container-page">
          <h2 id="implantations" className="text-3xl font-extrabold text-ink-950 sm:text-4xl">
            Nos implantations
          </h2>
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {site.locations.map((l) => (
              <li key={l.id} id={l.id} className="overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200">
                <iframe
                  title={`Plan d'accès : ${l.kind}, ${l.city}`}
                  src={mapEmbed(l.mapQuery)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-56 w-full border-0 grayscale-[30%]"
                />
                <div className="p-6">
                  <p className={`text-xs font-bold uppercase tracking-widest ${l.id === "usine" ? "text-accent-600" : "text-brand-600"}`}>{l.kind}</p>
                  <h3 className="mt-1 text-xl font-extrabold text-ink-950">
                    {l.city} – {l.area}
                  </h3>
                  <p className="text-slate-600">{l.address}</p>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                    <a href={mapLink(l.mapQuery)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand-600 hover:text-brand-800">
                      <Icon name="pin" size={16} /> Ouvrir dans Google Maps
                    </a>
                    <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 text-ink-800">
                      <Icon name="phone" size={16} /> {l.phone}
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
