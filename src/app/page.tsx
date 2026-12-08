import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/count-up";
import { FactoryVideo } from "@/components/factory-video";
import { HomeHero } from "@/components/home-hero";
import { LogoMarquee } from "@/components/logo-marquee";
import { Icon, type IconName } from "@/components/icons";
import { AirflowLines, ButtonLink, CtaBand, Eyebrow, IconBadge, SectionHeading } from "@/components/ui";
import { clients, processSteps, services, stats, strengths } from "@/lib/content";
import { categories, products } from "@/lib/products";
import { mapLink, site, whatsappLink } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TrustBar />
      <ProductRange />
      <Strengths />
      <Manufacturer />
      <Services />
      <Process />
      <Factory />
      <Locations />
      <CtaBand />
    </>
  );
}

/* ------------------------------------------------------------------ */

function TrustBar() {
  const icons: IconName[] = ["award", "clock", "layers", "pin"];
  return (
    <section aria-label="VENTIMETAUX en chiffres et références" className="relative z-10 -mt-16 pb-4 sm:-mt-20">
      <div className="container-page">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_70px_-30px_rgb(10_26_53/0.45)] ring-1 ring-slate-200">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex items-center gap-4 p-5 sm:p-7 ${i % 2 === 1 ? "border-l border-slate-100" : ""} ${i > 1 ? "border-t border-slate-100 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
              >
                <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 sm:flex">
                  <Icon name={icons[i]} size={22} />
                </span>
                <div className="flex flex-col">
                  <dt className="order-2 text-sm font-medium leading-snug text-slate-500">{s.label}</dt>
                  <dd className="text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
                    {s.value > 1000 ? s.value : <CountUp to={s.value} suffix={s.suffix} />}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-5 border-t border-slate-100 bg-surface/70 px-5 py-6 sm:px-7 lg:flex-row lg:items-center lg:gap-10">
            <p className="shrink-0 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Ils nous font
              <br className="hidden lg:block" /> confiance
            </p>
            <LogoMarquee items={clients} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section className="relative isolate overflow-hidden bg-surface py-20 lg:py-28">
      <div className="absolute inset-0 -z-10 bg-blueprint-light" aria-hidden="true" />
      <div className="absolute -right-40 top-10 -z-10 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" aria-hidden="true" />
      <div className="container-page">
        <SectionHeading
          eyebrow="Nos atouts"
          align="center"
          title={
            <>
              Six raisons de choisir <span className="text-brand-600">VENTIMETAUX</span>
            </>
          }
          intro="Une organisation industrielle pensée pour la qualité, la réactivité et la proximité avec vos chantiers."
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-28px_rgb(10_26_53/0.4)] hover:ring-brand-200"
            >
              <span
                aria-hidden="true"
                className="absolute right-6 top-5 text-5xl font-extrabold text-slate-100 transition-colors duration-300 group-hover:text-brand-50"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="relative flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-white ring-1 ring-brand-100">
                <Image
                  src={s.image}
                  alt=""
                  width={88}
                  height={88}
                  className="h-20 w-20 object-contain drop-shadow-[0_10px_14px_rgb(31_77_184/0.25)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
                />
              </span>
              <h3 className="relative mt-6 text-xl font-bold text-ink-950">{s.title}</h3>
              <p className="relative mt-3 leading-relaxed text-slate-600">{s.text}</p>
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-600 to-accent-500 transition-transform duration-500 group-hover:scale-x-100" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProductRange() {
  return (
    <section className="py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Ce que nous fabriquons"
          title={
            <>
              Cinq gammes pour <span className="text-brand-600">tous vos réseaux</span> d&apos;air
            </>
          }
          intro="Du conduit galvanisé à la hotte professionnelle, chaque produit sort de notre usine avec la même exigence de précision."
          action={
            <ButtonLink href="/produits" variant="outline" icon="arrowRight">
              Tout le catalogue
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid auto-rows-[minmax(17rem,auto)] gap-5 md:grid-cols-2 lg:grid-cols-6">
          {categories.map((c, i) => {
            const count = products.filter((p) => p.category === c.slug).length;
            const big = i === 0;
            return (
              <li
                key={c.slug}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
                className={big ? "md:col-span-2 lg:col-span-4 lg:row-span-2" : i === 1 ? "lg:col-span-2 lg:row-span-2" : "lg:col-span-2"}
              >
                <Link
                  href={`/produits/${c.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-surface ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_30px_60px_-25px_rgb(10_26_53/0.35)] hover:ring-brand-200"
                >
                  <div className={`relative flex-1 ${big ? "min-h-64 lg:min-h-80" : "min-h-40"}`}>
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes={big ? "(min-width: 1024px) 48rem, 100vw" : "(min-width: 1024px) 24rem, 50vw"}
                      className="object-contain p-6 mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-end justify-between gap-4 p-6 pt-0">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-brand-600">{count} références</p>
                      <h3 className={`mt-1 font-extrabold text-ink-950 ${big ? "text-2xl sm:text-3xl" : "text-xl"}`}>{c.name}</h3>
                      {big && <p className="mt-2 max-w-md text-slate-600">{c.short}</p>}
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink-900 ring-1 ring-slate-200 transition group-hover:bg-accent-500 group-hover:text-white group-hover:ring-accent-500">
                      <Icon name="arrowUpRight" size={18} />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Manufacturer() {
  const specs = [
    { k: "Nuance d'acier", v: "DX51D" },
    { k: "Protection", v: "Z275 · 275 g/m²" },
    { k: "Sections rectangulaires", v: "100×50 → 2000×1000 mm" },
    { k: "Diamètres circulaires", v: "Ø 100 → Ø 710 mm" },
  ];
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-2">
        <div data-reveal className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src="/images/hero-accueil.webp"
              alt="Gaine spiralée en acier galvanisé en sortie de machine dans l'usine VENTIMETAUX"
              fill
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="scale-[1.35] object-cover object-[78%_70%]"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 w-60 rounded-2xl bg-ink-950 p-5 text-white shadow-2xl sm:-right-8">
            <p className="text-4xl font-extrabold">
              <CountUp to={25} suffix="+" />
            </p>
            <p className="mt-1 text-sm text-slate-300">années d&apos;expérience cumulée au sein de notre équipe technique</p>
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="Fabricant et grossiste"
            title="La précision industrielle au service de vos chantiers"
            intro="La réussite d'une installation de ventilation ou de désenfumage repose sur la précision de ses composants. Dans notre usine, nous travaillons l'acier galvanisé, l'inox et l'aluminium pour livrer des pièces robustes, prêtes à poser et parfaitement adaptées à vos plans."
          />
          <dl data-reveal className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-slate-200 ring-1 ring-slate-200 sm:grid-cols-2">
            {specs.map((s) => (
              <div key={s.k} className="bg-white p-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{s.k}</dt>
                <dd className="mt-1 text-lg font-bold text-ink-950">{s.v}</dd>
              </div>
            ))}
          </dl>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/a-propos" variant="secondary" icon="arrowRight">
              Qui sommes-nous ?
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const list = services.filter((s) => s.slug !== "fabrication");
  return (
    <section className="bg-surface py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Nos services"
          title="Bien plus qu'un fournisseur : un partenaire de chantier"
          intro="Études, isolation, nettoyage, protection incendie et location de matériel : nous vous accompagnons de la conception à l'entretien."
          action={
            <ButtonLink href="/services" variant="outline" icon="arrowRight">
              Tous nos services
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <li key={s.slug} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 80}ms` }}>
              <Link
                href={`/services#${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgb(10_26_53/0.35)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink-950/50 to-transparent" />
                  <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-600 shadow-lg">
                    <Icon name={s.icon} size={20} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-ink-950">{s.name}</h3>
                  <p className="mt-2 text-slate-600">{s.tagline}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-brand-600">
                    En savoir plus
                    <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Comment ça marche"
          align="center"
          title="De vos plans à votre chantier, en 4 étapes"
        />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span
            className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 bg-[repeating-linear-gradient(90deg,var(--color-brand-300)_0_10px,transparent_10px_20px)] lg:block"
            aria-hidden="true"
          />
          {processSteps.map((s, i) => (
            <li key={s.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 100}ms` }} className="relative text-center">
              <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-lg ring-1 ring-slate-200">
                <Icon name={s.icon} size={26} />
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-accent-500 text-xs font-extrabold text-white ring-4 ring-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 text-lg font-bold text-ink-950">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
        <div data-reveal className="mt-14 flex flex-col items-center justify-center gap-3 rounded-3xl bg-surface p-6 text-center ring-1 ring-slate-200 sm:flex-row sm:justify-between sm:p-8 sm:text-left">
          <div>
            <p className="text-lg font-bold text-ink-950">Vos plans sont prêts ?</p>
            <p className="text-slate-600">Envoyez-les : nos techniciens vous répondent rapidement avec un devis détaillé.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/devis" icon="arrowRight">
              Démarrer mon projet
            </ButtonLink>
            <ButtonLink href={whatsappLink("Bonjour VENTIMETAUX, je souhaite vous envoyer mes plans pour un devis.")} variant="whatsapp">
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Factory() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-900 py-20 text-white lg:py-28">
      <div className="absolute inset-0 -z-10 bg-blueprint" aria-hidden="true" />
      <AirflowLines className="absolute inset-x-0 bottom-0 -z-10 h-72 w-full opacity-60" />
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div data-reveal>
          <Eyebrow tone="light">Notre usine</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem]">
            Une immersion au cœur de notre fabrication
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            À Japoma, à 100 m du stade, nos machines de précision et nos artisans experts transforment la matière
            première en solutions concrètes pour la qualité de l&apos;air de vos bâtiments.
          </p>
          <ul className="mt-8 space-y-3 text-slate-200">
            {["Chaîne de production automatisée", "Stock permanent d'accessoires", "Contrôle qualité à chaque étape"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500/20 text-brand-300">
                  <Icon name="check" size={14} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <FactoryVideo />
        </div>
      </div>
    </section>
  );
}

function Locations() {
  return (
    <section className="bg-surface py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Nos implantations"
          title="Deux agences et une usine, au plus près de vous"
          action={
            <ButtonLink href="/contact" variant="outline" icon="arrowRight">
              Nous contacter
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {site.locations.map((l, i) => (
            <li
              key={l.id}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              className="group flex flex-col rounded-2xl bg-white p-7 ring-1 ring-slate-200 transition hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <IconBadge name={l.id === "usine" ? "factory" : "building"} />
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${l.id === "usine" ? "bg-accent-50 text-accent-600" : "bg-brand-50 text-brand-700"}`}>
                  {l.kind}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-extrabold text-ink-950">{l.city}</h3>
              <p className="mt-1 font-semibold text-slate-700">{l.area}</p>
              <p className="text-slate-500">{l.address}</p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-5 text-sm font-semibold">
                <a href={mapLink(l.mapQuery)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand-600 hover:text-brand-800">
                  <Icon name="pin" size={16} /> Itinéraire
                </a>
                <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 text-ink-800 hover:text-brand-700">
                  <Icon name="phone" size={16} /> {l.phone}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
