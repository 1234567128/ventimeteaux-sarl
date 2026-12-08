import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { whatsappLink } from "@/lib/site";
import { BrandIcon, Icon, type IconName } from "./icons";

/* ------------------------------------------------------------------ */
/* Boutons                                                             */
/* ------------------------------------------------------------------ */

const variants = {
  primary:
    "bg-accent-500 text-white shadow-lg shadow-accent-500/25 hover:bg-accent-600 hover:-translate-y-0.5",
  secondary: "bg-ink-900 text-white hover:bg-ink-800 hover:-translate-y-0.5",
  outline: "border border-slate-300 bg-white text-ink-900 hover:border-brand-400 hover:text-brand-700",
  ghostLight: "border border-white/25 text-white hover:bg-white/10 hover:border-white/50",
  whatsapp: "bg-[#1fa855] text-white shadow-lg shadow-[#1fa855]/25 hover:bg-[#178f47] hover:-translate-y-0.5",
} as const;

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  icon?: IconName;
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", icon, size = "md", className = "", external }: ButtonProps) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl font-bold transition-all duration-200 ${
    size === "lg" ? "h-14 px-7 text-base" : "h-12 px-5 text-[0.95rem]"
  } ${variants[variant]} ${className}`;
  const content = (
    <>
      {variant === "whatsapp" && <BrandIcon name="whatsapp" size={20} />}
      {children}
      {icon && <Icon name={icon} size={18} />}
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Titres de section                                                   */
/* ------------------------------------------------------------------ */

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
        tone === "dark" ? "text-brand-600" : "text-brand-300"
      }`}
    >
      <span className="h-px w-6 bg-accent-500" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  action?: ReactNode;
}) {
  return (
    <div
      data-reveal
      className={`flex flex-col gap-6 ${align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}
    >
      <div className={align === "center" ? "max-w-3xl" : "max-w-2xl"}>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2
          className={`mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.75rem] ${
            tone === "dark" ? "text-ink-950" : "text-white"
          }`}
        >
          {title}
        </h2>
        {intro && (
          <p className={`mt-4 text-lg leading-relaxed ${tone === "dark" ? "text-slate-600" : "text-slate-300"}`}>{intro}</p>
        )}
      </div>
      {action}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Décor « flux d'air »                                                */
/* ------------------------------------------------------------------ */

export function AirflowLines({ className = "" }: { className?: string }) {
  const lines = [
    "M-50 120 C 200 40, 380 200, 640 110 S 1050 30, 1300 130",
    "M-50 200 C 220 120, 420 280, 680 190 S 1080 110, 1300 210",
    "M-50 280 C 240 200, 460 360, 720 270 S 1100 190, 1300 290",
  ];
  return (
    <svg
      viewBox="0 0 1250 400"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {lines.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgb(255 255 255 / 0.06)" strokeWidth="1.5" />
          <path
            d={d}
            fill="none"
            stroke={i === 1 ? "#dc2a2a" : "#5585e8"}
            strokeOpacity={i === 1 ? 0.55 : 0.5}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="60 340"
            className="animate-airflow"
            style={{ animationDelay: `${i * -2}s`, animationDuration: `${6 + i}s` }}
          />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* En-tête des pages intérieures                                       */
/* ------------------------------------------------------------------ */

export type Crumb = { href?: string; label: string };

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  return (
    <nav aria-label="Fil d'Ariane">
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${tone === "light" ? "text-slate-400" : "text-slate-500"}`}>
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <Icon name="chevronRight" size={14} className="opacity-60" />}
            {c.href ? (
              <Link href={c.href} className={`transition ${tone === "light" ? "hover:text-white" : "hover:text-brand-700"}`}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === "light" ? "text-white" : "text-ink-900"}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
  image,
  imagePosition = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  /** Image de fond optionnelle, assombrie à gauche pour garder le texte lisible. */
  image?: string;
  imagePosition?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 text-white">
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 animate-kenburns object-cover"
            style={{ objectPosition: imagePosition }}
          />
          {/* Voile : opaque sous le texte (gauche), léger à droite pour laisser voir la photo */}
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-950/80 via-ink-950/65 to-ink-950/90 lg:bg-gradient-to-r lg:from-ink-950/95 lg:via-ink-950/60 lg:to-ink-950/5"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-ink-950/70 to-transparent" aria-hidden="true" />
        </>
      )}
      {!image && (
        <>
          <div className="absolute inset-0 -z-10 bg-blueprint" aria-hidden="true" />
          <div className="absolute -left-32 top-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand-600/30 blur-3xl" aria-hidden="true" />
          <div className="absolute -right-20 bottom-0 -z-10 h-72 w-72 rounded-full bg-accent-500/15 blur-3xl" aria-hidden="true" />
        </>
      )}
      <AirflowLines className={`absolute inset-x-0 bottom-0 -z-10 h-56 w-full ${image ? "opacity-50" : "opacity-80"}`} />
      <div className={`container-page py-16 sm:py-20 lg:py-24 ${image ? "lg:min-h-[30rem]" : ""}`}>
        <Breadcrumbs items={[{ href: "/", label: "Accueil" }, ...crumbs]} />
        <div className="mt-8 max-w-3xl">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 className={`mt-4 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl ${image ? "[text-shadow:0_2px_18px_rgb(5_15_34/0.6)]" : ""}`}>{title}</h1>
          {intro && <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${image ? "text-slate-200" : "text-slate-300"}`}>{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Bandeau d'appel à l'action                                          */
/* ------------------------------------------------------------------ */

export function CtaBand({
  title = "Un projet de ventilation ? Parlons-en.",
  text = "Envoyez-nous vos plans ou vos dimensions : nos techniciens vous répondent rapidement avec une solution adaptée et un devis détaillé.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-20 lg:py-24">
      <div className="container-page">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-800 to-ink-950 px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-16"
        >
          <div className="absolute inset-0 -z-10 bg-blueprint" aria-hidden="true" />
          <AirflowLines className="absolute inset-0 -z-10 h-full w-full" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
              <p className="mt-4 max-w-xl text-lg text-brand-100">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row lg:justify-end">
              <ButtonLink href="/devis" size="lg" icon="arrowRight">
                Demander un devis
              </ButtonLink>
              <ButtonLink
                href={whatsappLink("Bonjour VENTIMETAUX, j'ai un projet de ventilation et je souhaite être conseillé.")}
                variant="whatsapp"
                size="lg"
              >
                WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IconBadge({ name, tone = "brand" }: { name: IconName; tone?: "brand" | "light" }) {
  return (
    <span
      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
        tone === "brand" ? "bg-brand-50 text-brand-600 ring-1 ring-brand-100" : "bg-white/10 text-white ring-1 ring-white/15"
      }`}
    >
      <Icon name={name} size={22} />
    </span>
  );
}
