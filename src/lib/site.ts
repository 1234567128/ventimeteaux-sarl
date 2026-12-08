/**
 * Informations générales de l'entreprise.
 * Modifiez ce fichier pour mettre à jour les coordonnées partout sur le site.
 */

export const site = {
  name: "VENTIMETAUX",
  legalName: "VENTIMETAUX SARL",
  tagline: "Votre solution pour un air parfait",
  description:
    "Fabricant et grossiste de produits de ventilation et de désenfumage au Cameroun : gaines et accessoires, caissons de ventilation, grilles et diffuseurs, hottes de cuisine et supports métalliques.",
  url: "https://www.ventimetaux.com",
  founded: 2022,
  copyrightYear: 2026,

  email: "ventimetaux@yahoo.com",

  /** Numéros affichés sur le site (format international sans espaces pour les liens). */
  phones: [
    { label: "+237 693 93 93 91", href: "+237693939391", note: "Agence de Douala" },
    { label: "+237 699 75 39 83", href: "+237699753983", note: "Service commercial" },
    { label: "+237 690 44 64 10", href: "+237690446410", note: "Agence de Yaoundé" },
  ],

  /** Numéro WhatsApp utilisé pour les demandes de devis (sans + ni espaces). */
  whatsapp: "237693939391",

  locations: [
    {
      id: "agence-douala",
      kind: "Agence 1",
      city: "Douala",
      area: "Akwa – Bessengue",
      address: "Immeuble Tout pour Moto",
      phone: "+237 693 93 93 91",
      mapQuery: "Akwa Bessengue, Douala, Cameroun",
    },
    {
      id: "agence-yaounde",
      kind: "Agence 2",
      city: "Yaoundé",
      area: "Marché Nkol-Eton",
      address: "À 100 m de Congelcam",
      phone: "+237 690 44 64 10",
      mapQuery: "Marché Nkol-Eton, Yaoundé, Cameroun",
    },
    {
      id: "usine",
      kind: "Usine de fabrication",
      city: "Douala",
      area: "Japoma",
      address: "À 100 m du stade de Japoma",
      phone: "+237 699 75 39 83",
      mapQuery: "Stade de Japoma, Douala, Cameroun",
    },
  ],

  /**
   * Réseaux sociaux : renseignez l'URL complète pour afficher l'icône.
   * Une valeur vide masque le réseau.
   */
  socials: {
    facebook: "",
    linkedin: "",
    instagram: "",
    tiktok: "",
    snapchat: "",
  },

  /** Identifiant de la vidéo YouTube de l'usine (ex. « dQw4w9WgXcQ »). Vide = lien vers YouTube. */
  youtubeVideoId: "",

  /** Lien vers le catalogue PDF (ex. « /catalogue-ventimetaux.pdf »). Vide = demande par formulaire. */
  catalogueUrl: "",
} as const;

export const mainNav = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/applications", label: "Applications" },
  { href: "/services", label: "Services" },
  { href: "/produits", label: "Produits" },
  { href: "/contact", label: "Contactez-nous" },
] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mapEmbed(query: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function mapLink(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
