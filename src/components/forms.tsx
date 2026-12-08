"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { categories, products } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";
import { BrandIcon, Icon } from "./icons";

/*
 * Les formulaires préparent le message et l'ouvrent dans WhatsApp ou dans la messagerie
 * de l'utilisateur. Pour un envoi automatique par e-mail, brancher ici un service
 * (Resend, Formspree…) dans une Server Action.
 */

type Errors = Record<string, string>;
type FieldDef = { name: string; label: string; required?: boolean; type?: "email" | "tel" };

const inputCls =
  "block w-full rounded-xl border bg-white px-4 py-3 text-base text-ink-900 shadow-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100 aria-[invalid=true]:border-accent-500 aria-[invalid=true]:ring-accent-100";

function validate(defs: FieldDef[], data: FormData): Errors {
  const errors: Errors = {};
  for (const d of defs) {
    const v = String(data.get(d.name) ?? "").trim();
    if (d.required && !v) errors[d.name] = `Veuillez renseigner : ${d.label.toLowerCase()}.`;
    else if (v && d.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
      errors[d.name] = "Adresse e-mail invalide (ex. nom@entreprise.com).";
    else if (v && d.type === "tel" && v.replace(/[^\d]/g, "").length < 8)
      errors[d.name] = "Numéro de téléphone incomplet.";
  }
  return errors;
}

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
  className = "",
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink-800">
        {label} {required ? <span className="text-accent-500" aria-hidden="true">*</span> : <span className="font-normal text-slate-400">(facultatif)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-accent-600">
          <Icon name="close" size={14} /> {error}
        </p>
      )}
    </div>
  );
}

function useFormState(defs: FieldDef[]) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<null | "whatsapp" | "email">(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const a11y = (name: string, hint?: boolean) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : hint ? `${name}-hint` : undefined,
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const def = defs.find((d) => d.name === name);
      if (!def) return;
      const fd = new FormData();
      fd.set(name, e.currentTarget.value);
      const err = validate([def], fd)[name];
      setErrors((prev) => {
        const next = { ...prev };
        if (err) next[name] = err;
        else delete next[name];
        return next;
      });
    },
  });

  const submit = (e: FormEvent<HTMLFormElement>, build: (d: FormData) => { subject: string; body: string }) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const errs = validate(defs, data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value === "email" ? "email" : "whatsapp";
    const { subject, body } = build(data);
    const url =
      channel === "whatsapp"
        ? whatsappLink(body)
        : `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, channel === "whatsapp" ? "_blank" : "_self", "noopener");
    setSent(channel);
  };

  const summary = Object.keys(errors).length > 0 && (
    <div
      ref={summaryRef}
      tabIndex={-1}
      role="alert"
      aria-labelledby="form-errors-title"
      className="mb-6 rounded-xl border border-accent-200 bg-accent-50 p-4 focus:outline-none focus:ring-4 focus:ring-accent-100"
    >
      <p id="form-errors-title" className="font-bold text-accent-700">
        Merci de corriger {Object.keys(errors).length > 1 ? "les champs suivants" : "le champ suivant"} :
      </p>
      <ul className="mt-2 list-inside list-disc text-sm text-accent-700">
        {Object.entries(errors).map(([k, v]) => (
          <li key={k}>
            <a href={`#${k}`} className="underline underline-offset-2">
              {v}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return { errors, sent, setSent, a11y, submit, summary };
}

function SubmitButtons() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button
        type="submit"
        value="whatsapp"
        className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-xl bg-[#1fa855] px-6 font-bold text-white shadow-lg shadow-[#1fa855]/25 transition hover:-translate-y-0.5 hover:bg-[#178f47]"
      >
        <BrandIcon name="whatsapp" size={20} /> Envoyer via WhatsApp
      </button>
      <button
        type="submit"
        value="email"
        className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-xl bg-ink-900 px-6 font-bold text-white transition hover:-translate-y-0.5 hover:bg-ink-800"
      >
        <Icon name="send" size={18} /> Envoyer par e-mail
      </button>
    </div>
  );
}

function Success({ channel, onReset }: { channel: "whatsapp" | "email"; onReset: () => void }) {
  return (
    <div role="status" className="flex flex-col items-center rounded-2xl bg-emerald-50 px-6 py-12 text-center ring-1 ring-emerald-200">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
        <Icon name="check" size={30} />
      </span>
      <h3 className="mt-5 text-2xl font-extrabold text-ink-950">Votre message est prêt !</h3>
      <p className="mt-2 max-w-md text-slate-600">
        {channel === "whatsapp"
          ? "WhatsApp s'est ouvert avec votre demande pré-remplie : il ne vous reste qu'à appuyer sur « Envoyer »."
          : "Votre messagerie s'est ouverte avec votre demande pré-remplie : il ne vous reste qu'à l'envoyer."}{" "}
        Nos équipes vous répondent dans les meilleurs délais.
      </p>
      <p className="mt-4 text-sm text-slate-500">
        Rien ne s&apos;est ouvert ? Appelez-nous au{" "}
        <a href={`tel:${site.phones[0].href}`} className="font-semibold text-brand-700 underline">
          {site.phones[0].label}
        </a>
        .
      </p>
      <button type="button" onClick={onReset} className="mt-6 font-semibold text-brand-600 underline underline-offset-4">
        Envoyer une autre demande
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Formulaire de contact                                               */
/* ------------------------------------------------------------------ */

const contactDefs: FieldDef[] = [
  { name: "nom", label: "Votre nom", required: true },
  { name: "email", label: "Adresse e-mail", type: "email" },
  { name: "telephone", label: "Téléphone", required: true, type: "tel" },
  { name: "message", label: "Votre message", required: true },
];

export function ContactForm() {
  const { errors, sent, setSent, a11y, submit, summary } = useFormState(contactDefs);
  if (sent) return <Success channel={sent} onReset={() => setSent(null)} />;

  return (
    <form
      noValidate
      onSubmit={(e) =>
        submit(e, (d) => ({
          subject: `[Site web] ${d.get("sujet") || "Demande d'information"}`,
          body: [
            `Bonjour VENTIMETAUX,`,
            ``,
            String(d.get("message")),
            ``,
            `— ${d.get("nom")}`,
            `Tél. : ${d.get("telephone")}`,
            d.get("email") ? `E-mail : ${d.get("email")}` : "",
            d.get("sujet") ? `Objet : ${d.get("sujet")}` : "",
          ]
            .filter((l) => l !== "")
            .join("\n"),
        }))
      }
    >
      {summary}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="nom" label="Votre nom" required error={errors.nom}>
          <input {...a11y("nom")} autoComplete="name" className={inputCls} placeholder="Jean Mballa" />
        </Field>
        <Field id="telephone" label="Téléphone" required error={errors.telephone}>
          <input {...a11y("telephone")} type="tel" autoComplete="tel" inputMode="tel" className={inputCls} placeholder="6 XX XX XX XX" />
        </Field>
        <Field id="email" label="Adresse e-mail" error={errors.email}>
          <input {...a11y("email")} type="email" autoComplete="email" className={inputCls} placeholder="nom@entreprise.com" />
        </Field>
        <Field id="sujet" label="Sujet">
          <select id="sujet" name="sujet" className={inputCls} defaultValue="">
            <option value="">Choisir un sujet…</option>
            <option>Demande d&apos;information produit</option>
            <option>Demande de devis</option>
            <option>Services (calorifugeage, nettoyage, flocage…)</option>
            <option>Location d&apos;outils ou d&apos;échafaudages</option>
            <option>Service après-vente</option>
            <option>Autre</option>
          </select>
        </Field>
        <Field id="message" label="Votre message" required error={errors.message} className="sm:col-span-2">
          <textarea {...a11y("message")} rows={5} className={inputCls} placeholder="Décrivez votre besoin…" />
        </Field>
      </div>
      <div className="mt-6">
        <SubmitButtons />
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Formulaire de devis                                                 */
/* ------------------------------------------------------------------ */

const quoteDefs: FieldDef[] = [
  { name: "gamme", label: "Gamme de produits", required: true },
  { name: "nom", label: "Nom et prénom", required: true },
  { name: "telephone", label: "Téléphone", required: true, type: "tel" },
  { name: "email", label: "Adresse e-mail", type: "email" },
  { name: "ville", label: "Ville de livraison", required: true },
];

export function QuoteForm() {
  const params = useSearchParams();
  return (
    <QuoteFormInner
      key={params.toString()}
      initialGamme={params.get("gamme") ?? (params.get("demande") === "catalogue" ? "catalogue" : "")}
      initialProduit={params.get("produit") ?? ""}
    />
  );
}

export function QuoteFormInner({ initialGamme = "", initialProduit = "" }: { initialGamme?: string; initialProduit?: string }) {
  const { errors, sent, setSent, a11y, submit, summary } = useFormState(quoteDefs);
  const [gamme, setGamme] = useState(initialGamme);
  const productName = products.find((p) => p.slug === initialProduit)?.name ?? "";
  const options = products.filter((p) => p.category === gamme);

  if (sent) return <Success channel={sent} onReset={() => setSent(null)} />;

  return (
    <form
      noValidate
      onSubmit={(e) =>
        submit(e, (d) => {
          const g = categories.find((c) => c.slug === d.get("gamme"))?.name ?? "Catalogue / documentation";
          const lines = [
            `Bonjour VENTIMETAUX, je souhaite recevoir un devis.`,
            ``,
            `• Gamme : ${g}`,
            d.get("produit") ? `• Produit : ${d.get("produit")}` : "",
            d.get("dimensions") ? `• Dimensions : ${d.get("dimensions")}` : "",
            d.get("quantite") ? `• Quantité : ${d.get("quantite")}` : "",
            d.get("isolation") === "oui" ? `• Avec isolation` : "",
            d.get("delai") ? `• Délai souhaité : ${d.get("delai")}` : "",
            d.get("details") ? `\n${d.get("details")}` : "",
            ``,
            `— ${d.get("nom")}${d.get("entreprise") ? `, ${d.get("entreprise")}` : ""}`,
            `Tél. : ${d.get("telephone")}`,
            d.get("email") ? `E-mail : ${d.get("email")}` : "",
            `Ville : ${d.get("ville")}`,
          ];
          return { subject: `[Devis] ${g}`, body: lines.filter((l) => l !== "").join("\n") };
        })
      }
    >
      {summary}

      <fieldset>
        <legend className="flex items-center gap-3 text-lg font-extrabold text-ink-950">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm text-white">1</span>
          Votre projet
        </legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field id="gamme" label="Gamme de produits" required error={errors.gamme}>
            <select {...a11y("gamme")} value={gamme} onChange={(e) => setGamme(e.target.value)} className={inputCls}>
              <option value="">Choisir une gamme…</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
              <option value="catalogue">Catalogue / documentation</option>
            </select>
          </Field>
          <Field id="produit" label="Produit" hint="Laissez vide si vous avez plusieurs besoins.">
            <input
              id="produit"
              name="produit"
              list="produits-liste"
              defaultValue={productName}
              aria-describedby="produit-hint"
              className={inputCls}
              placeholder="Ex. Coude 90°, CVDP700-VM…"
            />
            <datalist id="produits-liste">
              {options.map((p) => (
                <option key={p.slug} value={p.name} />
              ))}
            </datalist>
          </Field>
          <Field id="dimensions" label="Dimensions / sections" hint="Ex. 400 × 300 mm, Ø 250 mm, longueur 2 m.">
            <input id="dimensions" name="dimensions" aria-describedby="dimensions-hint" className={inputCls} />
          </Field>
          <Field id="quantite" label="Quantité">
            <input id="quantite" name="quantite" inputMode="numeric" className={inputCls} placeholder="Ex. 20 pièces, 50 ml" />
          </Field>
          <Field id="delai" label="Délai souhaité">
            <select id="delai" name="delai" className={inputCls} defaultValue="">
              <option value="">Indifférent</option>
              <option>Urgent (moins d&apos;une semaine)</option>
              <option>Sous 2 à 3 semaines</option>
              <option>Sous 1 mois</option>
              <option>Projet à plus long terme</option>
            </select>
          </Field>
          <fieldset className="flex flex-col justify-end">
            <legend className="mb-1.5 text-sm font-semibold text-ink-800">Isolation thermique</legend>
            <div className="flex gap-3">
              {[
                ["non", "Sans isolation"],
                ["oui", "Avec isolation"],
              ].map(([v, l]) => (
                <label
                  key={v}
                  className="flex h-[3.15rem] flex-1 items-center gap-2 rounded-xl border border-slate-300 px-4 text-sm font-medium text-ink-800 transition has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 has-[:checked]:text-brand-800"
                >
                  <input type="radio" name="isolation" value={v} defaultChecked={v === "non"} className="accent-brand-600" />
                  {l}
                </label>
              ))}
            </div>
          </fieldset>
          <Field id="details" label="Précisions" className="sm:col-span-2" hint="Matériau souhaité, épaisseur, plans disponibles…">
            <textarea id="details" name="details" rows={4} aria-describedby="details-hint" className={inputCls} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="mt-10">
        <legend className="flex items-center gap-3 text-lg font-extrabold text-ink-950">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm text-white">2</span>
          Vos coordonnées
        </legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field id="nom" label="Nom et prénom" required error={errors.nom}>
            <input {...a11y("nom")} autoComplete="name" className={inputCls} />
          </Field>
          <Field id="entreprise" label="Entreprise">
            <input id="entreprise" name="entreprise" autoComplete="organization" className={inputCls} />
          </Field>
          <Field id="telephone" label="Téléphone" required error={errors.telephone}>
            <input {...a11y("telephone")} type="tel" autoComplete="tel" inputMode="tel" className={inputCls} placeholder="6 XX XX XX XX" />
          </Field>
          <Field id="email" label="Adresse e-mail" error={errors.email}>
            <input {...a11y("email")} type="email" autoComplete="email" className={inputCls} />
          </Field>
          <Field id="ville" label="Ville de livraison" required error={errors.ville}>
            <input {...a11y("ville")} autoComplete="address-level2" className={inputCls} placeholder="Douala, Yaoundé…" />
          </Field>
        </div>
      </fieldset>

      <div className="mt-10 border-t border-slate-200 pt-8">
        <SubmitButtons />
        <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
          <Icon name="shield" size={16} /> Vos informations servent uniquement à établir votre devis.
        </p>
      </div>
    </form>
  );
}
