import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm, QuoteFormInner } from "@/components/forms";
import { BrandIcon, Icon } from "@/components/icons";
import { PageHero } from "@/components/ui";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Demander un devis",
  description:
    "Demandez un devis gratuit pour vos gaines, caissons, grilles, hottes de cuisine ou supports métalliques. Réponse rapide de l'équipe VENTIMETAUX.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Devis gratuit"
        title="Décrivez votre projet, nous nous occupons du reste"
        intro="Quelques informations suffisent pour que nos techniciens vous proposent une solution adaptée et un devis détaillé."
        crumbs={[{ label: "Demander un devis" }]}
        image="/images/services/etudes-techniques.webp"
        imagePosition="70% center"
      />

      <section className="relative -mt-10 pb-24">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_22rem]">
          <div className="rounded-3xl bg-white p-6 shadow-[0_30px_80px_-30px_rgb(10_26_53/0.35)] ring-1 ring-slate-200 sm:p-10">
            <Suspense fallback={<QuoteFormInner />}>
              <QuoteForm />
            </Suspense>
          </div>

          <aside className="space-y-5 lg:pt-10">
            <div className="rounded-3xl bg-ink-950 bg-blueprint p-7 text-white">
              <h2 className="text-lg font-extrabold">Pourquoi nous choisir ?</h2>
              <ul className="mt-5 space-y-4">
                {[
                  { icon: "clock" as const, t: "Réponse rapide", d: "Un technicien étudie votre demande dans les meilleurs délais." },
                  { icon: "ruler" as const, t: "Fabrication sur mesure", d: "Des pièces fabriquées selon vos plans et dimensions." },
                  { icon: "shield" as const, t: "Qualité normée", d: "Acier galvanisé DX51D Z275 conforme NF EN 10346." },
                ].map((b) => (
                  <li key={b.t} className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-300">
                      <Icon name={b.icon} size={20} />
                    </span>
                    <span>
                      <span className="block font-bold">{b.t}</span>
                      <span className="text-sm text-slate-400">{b.d}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-surface p-7 ring-1 ring-slate-200">
              <h2 className="font-extrabold text-ink-950">Vous préférez nous parler ?</h2>
              <ul className="mt-4 space-y-3">
                {site.phones.map((p) => (
                  <li key={p.href}>
                    <a href={`tel:${p.href}`} className="group flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 ring-1 ring-slate-200 transition group-hover:bg-brand-600 group-hover:text-white">
                        <Icon name="phone" size={18} />
                      </span>
                      <span>
                        <span className="block font-bold text-ink-900">{p.label}</span>
                        <span className="text-sm text-slate-500">{p.note}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink("Bonjour VENTIMETAUX, je souhaite un devis.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex h-12 items-center justify-center gap-2 rounded-xl bg-[#1fa855] font-bold text-white transition hover:bg-[#178f47]"
              >
                <BrandIcon name="whatsapp" size={20} /> Discuter sur WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
