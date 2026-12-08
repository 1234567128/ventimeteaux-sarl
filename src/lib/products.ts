/**
 * Catalogue produits VENTIMETAUX.
 * Ajouter un produit = ajouter une entrée dans `products` : sa page est générée automatiquement.
 */

export type Spec = { label: string; value: string };

export type Subcategory = { slug: string; name: string; description: string };

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string;
  highlights: string[];
  subcategories?: Subcategory[];
};

export type Product = {
  slug: string;
  category: string;
  subcategory?: string;
  name: string;
  reference?: string;
  image?: string;
  summary: string;
  specs: Spec[];
  uses: string[];
  advantages: string[];
  /** Caractéristiques chiffrées communiquées sur demande. */
  onRequest?: string[];
};

export const categories: Category[] = [
  {
    slug: "gaines-et-accessoires",
    name: "Gaines et accessoires",
    short: "Réseaux rectangulaires, circulaires et pièces spéciales en acier galvanisé.",
    description:
      "Nous concevons et fabriquons une gamme complète de gaines et d'accessoires aérauliques, rectangulaires et circulaires, répondant aux exigences d'étanchéité les plus strictes. Acier galvanisé, inox ou aluminium : chaque pièce est prête à poser et adaptée à vos plans.",
    image: "/images/categories/gaines.webp",
    highlights: ["Acier galvanisé DX51D Z275", "Épaisseurs 6/10 à 10/10", "Fabrication sur mesure"],
    subcategories: [
      {
        slug: "rectangulaires",
        name: "Pièces rectangulaires",
        description: "Gaines et raccords à section rectangulaire, de 100 × 50 à 2000 × 1000 mm.",
      },
      {
        slug: "circulaires",
        name: "Pièces circulaires",
        description: "Conduits spiralés et accessoires circulaires, du Ø 100 au Ø 710 mm.",
      },
      {
        slug: "speciales",
        name: "Pièces spéciales",
        description: "Transformations, plénums et pièces de raccordement conçues à la demande.",
      },
    ],
  },
  {
    slug: "caissons-de-ventilation",
    name: "Caissons de ventilation",
    short: "Caissons simple et double flux, silencieux et économes en énergie.",
    description:
      "Des unités d'extraction et d'insufflation silencieuses et économes en énergie. En simple flux pour un renouvellement d'air efficace, ou en double flux avec récupération de calories pour réduire vos factures d'énergie.",
    image: "/images/categories/caissons.webp",
    highlights: ["Simple et double flux", "Faible consommation", "Installation en faux plafond"],
    subcategories: [
      {
        slug: "simple-flux",
        name: "Caissons simple flux",
        description: "Extraction ou insufflation d'air pour un renouvellement continu.",
      },
      {
        slug: "double-flux",
        name: "Caissons double flux",
        description: "Insufflation et extraction combinées avec récupération de chaleur.",
      },
    ],
  },
  {
    slug: "grilles-et-diffuseurs",
    name: "Grilles et diffuseurs",
    short: "Diffusion homogène et silencieuse de l'air, au mur comme au plafond.",
    description:
      "Nos grilles et diffuseurs assurent une diffusion de l'air homogène et silencieuse, sans courants d'air désagréables. Ils s'intègrent discrètement dans les murs et faux plafonds de vos bureaux, commerces et logements.",
    image: "/images/categories/grilles.webp",
    highlights: ["Montage sur plénum", "Design épuré", "Diffusion silencieuse"],
  },
  {
    slug: "hottes-de-cuisine",
    name: "Hottes de cuisine",
    short: "Hottes professionnelles sur mesure pour la restauration.",
    description:
      "Des systèmes de captage sur mesure pour les cuisines professionnelles : captation immédiate des fumées, graisses et odeurs de cuisson, dans le respect des normes d'hygiène et de sécurité incendie.",
    image: "/images/categories/hottes.webp",
    highlights: ["Murales ou centrales", "Inox alimentaire", "Sur mesure"],
  },
  {
    slug: "supports-metalliques",
    name: "Supports métalliques",
    short: "Supports robustes pour unités extérieures de climatisation.",
    description:
      "Nos supports métalliques sécurisent les unités extérieures de climatisation contre les aléas climatiques, les surélèvent pour prévenir la corrosion et optimisent la circulation de l'air.",
    image: "/images/categories/supports.webp",
    highlights: ["Traitement anticorrosion", "Fixation murale", "Pose rapide"],
  },
];

/* ------------------------------------------------------------------ */
/* Fiches génériques pour les gaines et accessoires                    */
/* ------------------------------------------------------------------ */

const steelSpecs = (thickness = "6/10, 7/10, 8/10, 10/10"): Spec[] => [
  { label: "Matériau", value: "Acier galvanisé" },
  { label: "Nuance d'acier", value: "DX51D selon NF EN 10346" },
  { label: "Protection anticorrosion", value: "Z275 (275 g de zinc / m²)" },
  { label: "Épaisseurs", value: thickness },
  { label: "Isolation (option)", value: "Laine de verre ou Armaflex" },
];

const ductUses = [
  "Réseaux de climatisation et de ventilation",
  "Bâtiments résidentiels, tertiaires et industriels",
];

const ductAdvantages = [
  "Installation rapide grâce à nos systèmes de jonction",
  "Maintenance réduite et durée de vie prolongée",
  "Réduction des pertes de charge et débit d'air optimisé",
];

type PieceInput = {
  slug: string;
  name: string;
  image?: string;
  summary: string;
  extra?: Spec[];
};

function piece(sub: "rectangulaires" | "circulaires" | "speciales", p: PieceInput): Product {
  const sizes =
    sub === "circulaires"
      ? { label: "Sections", value: "Multiples, sur mesure selon vos besoins" }
      : { label: "Tailles", value: "Multiples, sur mesure selon vos besoins" };
  return {
    slug: p.slug,
    category: "gaines-et-accessoires",
    subcategory: sub,
    name: p.name,
    image: p.image,
    summary: p.summary,
    specs: [...steelSpecs(), ...(p.extra ?? [sizes])],
    uses: ductUses,
    advantages: ductAdvantages,
  };
}

const rect = (p: PieceInput) => piece("rectangulaires", p);
const circ = (p: PieceInput) => piece("circulaires", p);
const spec = (p: PieceInput) => piece("speciales", p);

const img = (name: string) => `/images/produits/${name}.webp`;

export const products: Product[] = [
  /* ---------- Pièces rectangulaires ---------- */
  rect({
    slug: "gaine-rectangulaire",
    name: "Gaine rectangulaire",
    image: img("rect-gaine"),
    summary:
      "Conduit rectangulaire en tôle d'acier galvanisé pour la distribution et l'extraction de l'air, fabriqué aux dimensions de votre réseau.",
    extra: [
      { label: "Sections", value: "De 100 × 50 à 2000 × 1000 mm" },
      { label: "Longueurs standards", value: "2 m (petites sections) · 1 m (grandes sections)" },
      { label: "Sur mesure", value: "Autres longueurs disponibles sur commande" },
    ],
  }),
  rect({ slug: "coude-rectangulaire", name: "Coude 90° et 45°", image: img("rect-coude"), summary: "Coude rectangulaire pour changer la direction du réseau à 90° ou 45° tout en limitant les pertes de charge." }),
  rect({ slug: "reduction-centree-rectangulaire", name: "Réduction centrée", image: img("rect-reduction-centree"), summary: "Pièce de transition symétrique entre deux sections rectangulaires différentes." }),
  rect({ slug: "reduction-excentree-rectangulaire", name: "Réduction excentrée", image: img("rect-reduction-excentree"), summary: "Transition asymétrique entre deux sections, idéale pour conserver une face plane contre un plafond ou une paroi." }),
  rect({ slug: "te-culotte-rectangulaire", name: "Té culotte", image: img("rect-te-culotte"), summary: "Répartit un flux d'air principal en deux branches de façon équilibrée." }),
  rect({ slug: "te-droit-rectangulaire", name: "Té droit", image: img("rect-te-droit"), summary: "Dérivation à 90° sur un réseau rectangulaire pour desservir une nouvelle branche." }),
  rect({ slug: "te-branchement-rectangulaire", name: "Té avec branchement rectangulaire", image: img("rect-te-branchement-rectangulaire"), summary: "Gaine équipée d'un piquage rectangulaire pour raccorder une dérivation sans pièce supplémentaire." }),
  rect({ slug: "te-branchement-circulaire", name: "Té avec branchement circulaire", image: img("rect-te-branchement-circulaire"), summary: "Raccord entre un réseau rectangulaire et un conduit circulaire, pour des transitions propres et étanches." }),
  rect({ slug: "bouchon-rectangulaire", name: "Bouchon", image: img("rect-bouchon"), summary: "Obturateur d'extrémité pour fermer proprement une gaine rectangulaire." }),
  rect({ slug: "piquage-rectangulaire", name: "Piquage", summary: "Piquage rectangulaire pour créer une prise d'air sur une gaine existante." }),
  rect({ slug: "registre-rectangulaire", name: "Registre", image: img("rect-registre"), summary: "Volet de réglage manuel pour équilibrer les débits ou isoler une partie du réseau." }),
  rect({ slug: "deviation-rectangulaire", name: "Déviation", image: img("rect-deviation"), summary: "Décalage de réseau pour contourner un obstacle (poutre, canalisation) sans changer de section." }),

  /* ---------- Pièces circulaires ---------- */
  circ({
    slug: "gaine-circulaire",
    name: "Gaine circulaire",
    image: img("circ-gaine"),
    summary:
      "Conduit circulaire spiralé en bobine d'acier galvanisé, léger, rigide et rapide à poser.",
    extra: [
      { label: "Diamètres", value: "Du Ø 100 au Ø 710 mm" },
      { label: "Longueur standard", value: "3 m" },
      { label: "Sur mesure", value: "Autres longueurs disponibles sur commande" },
    ],
  }),
  circ({ slug: "coude-circulaire", name: "Coude 90° et 45°", image: img("circ-coude"), summary: "Coude circulaire à segments pour orienter le réseau à 90° ou 45° avec un écoulement fluide." }),
  circ({ slug: "te-droit-circulaire", name: "Té droit", image: img("circ-te-droit"), summary: "Dérivation circulaire à 90° pour desservir une nouvelle branche du réseau." }),
  circ({ slug: "te-oblique-circulaire", name: "Té oblique", image: img("circ-te-oblique"), summary: "Dérivation à 45° qui réduit les turbulences et les pertes de charge." }),
  circ({ slug: "te-culotte-circulaire", name: "Té culotte", image: img("circ-te-culotte"), summary: "Divise un flux principal en deux branches circulaires équilibrées." }),
  circ({ slug: "reduction-centree-circulaire", name: "Réduction centrée", image: img("circ-reduction-centree"), summary: "Transition concentrique entre deux diamètres." }),
  circ({ slug: "reduction-excentree-circulaire", name: "Réduction excentrée", image: img("circ-reduction-excentree"), summary: "Transition entre deux diamètres en conservant une génératrice alignée." }),
  circ({ slug: "bouchon-circulaire", name: "Bouchon", image: img("circ-bouchon"), summary: "Obturateur d'extrémité à emboîtement pour conduit circulaire." }),
  circ({ slug: "registre-circulaire", name: "Registre", image: img("circ-registre"), summary: "Volet de réglage pour ajuster le débit ou isoler une branche circulaire." }),
  circ({ slug: "manchon-circulaire", name: "Manchon", image: img("circ-manchon"), summary: "Raccord de jonction entre deux conduits circulaires de même diamètre." }),
  circ({ slug: "piquage-plat-circulaire", name: "Piquage plat 90° et 45°", image: img("circ-piquage-plat"), summary: "Prise d'air à fixer sur une gaine ou un plénum, droite ou inclinée à 45°." }),
  circ({ slug: "piquage-express-circulaire", name: "Piquage express", image: img("circ-piquage-express"), summary: "Piquage à collerette pour un raccordement rapide sur gaine existante." }),
  circ({ slug: "sifflet-grillage", name: "Sifflet grillagé", image: img("circ-sifflet-grillage"), summary: "Terminal d'extrémité biseauté avec grillage de protection contre les nuisibles et les débris." }),
  circ({ slug: "chapeau-chinois", name: "Chapeau chinois", image: img("circ-chapeau-chinois"), summary: "Sortie de toiture qui protège le conduit de la pluie tout en laissant l'air s'échapper." }),

  /* ---------- Pièces spéciales ---------- */
  spec({ slug: "transformation", name: "Transformation", image: img("spec-transformation"), summary: "Transition d'une section rectangulaire vers une section circulaire (ou l'inverse)." }),
  spec({ slug: "plenum-soufflage-extraction", name: "Plénum de soufflage / extraction", image: img("spec-plenum"), summary: "Caisson de répartition qui alimente grilles et diffuseurs de manière homogène." }),
  spec({ slug: "transformation-deux-voies", name: "Transformation à deux voies", image: img("spec-transformation-deux-voies"), summary: "Pièce de répartition d'un réseau principal vers deux conduits circulaires." }),
  spec({ slug: "te-trois-voies-inegales", name: "Té à trois voies inégales", image: img("spec-te-trois-voies"), summary: "Raccord spécial à trois sections différentes, conçu selon vos plans." }),

  /* ---------- Caissons ---------- */
  {
    slug: "cvsp300-vm",
    category: "caissons-de-ventilation",
    subcategory: "simple-flux",
    name: "Caisson simple flux CVSP300-VM",
    reference: "CVSP300-VM",
    image: img("cvsp300-vm"),
    summary: "Caisson de ventilation simple flux compact pour le renouvellement d'air des locaux.",
    specs: [{ label: "Type", value: "Caisson de ventilation simple flux" }],
    uses: ["Renouvellement d'air simple flux", "Installation en faux plafond"],
    advantages: ["Faible consommation", "Fonctionnement silencieux"],
    onRequest: ["Dimensions (L × l × H)", "Débit", "Puissance"],
  },
  {
    slug: "cvsp400-vm",
    category: "caissons-de-ventilation",
    subcategory: "simple-flux",
    name: "Caisson simple flux CVSP400-VM",
    reference: "CVSP400-VM",
    image: img("cvsp400-vm"),
    summary: "Caisson simple flux de plus forte capacité pour les locaux tertiaires et industriels.",
    specs: [{ label: "Type", value: "Caisson de ventilation simple flux" }],
    uses: ["Renouvellement d'air simple flux", "Installation en faux plafond"],
    advantages: ["Faible consommation", "Fonctionnement silencieux"],
    onRequest: ["Dimensions (L × l × H)", "Débit", "Puissance"],
  },
  {
    slug: "cvdp700-vm",
    category: "caissons-de-ventilation",
    subcategory: "double-flux",
    name: "Caisson double flux CVDP700-VM",
    reference: "CVDP700-VM",
    image: img("cvdp700-vm"),
    summary: "Caisson double flux avec récupération de calories pour un air sain et des économies d'énergie.",
    specs: [{ label: "Type", value: "Caisson de ventilation double flux" }],
    uses: ["Renouvellement d'air double flux", "Installation en faux plafond"],
    advantages: ["Faible consommation", "Fonctionnement silencieux", "Récupération de calories"],
    onRequest: ["Dimensions (L × l × H)", "Débit", "Puissance"],
  },
  {
    slug: "cvdp1000-vm",
    category: "caissons-de-ventilation",
    subcategory: "double-flux",
    name: "Caisson double flux CVDP1000-VM",
    reference: "CVDP1000-VM",
    image: img("cvdp1000-vm"),
    summary: "Caisson double flux grande capacité pour bureaux, établissements recevant du public et sites industriels.",
    specs: [{ label: "Type", value: "Caisson de ventilation double flux" }],
    uses: ["Renouvellement d'air double flux", "Installation en faux plafond"],
    advantages: ["Faible consommation", "Fonctionnement silencieux", "Récupération de calories"],
    onRequest: ["Dimensions (L × l × H)", "Débit", "Puissance"],
  },

  /* ---------- Grilles et diffuseurs ---------- */
  {
    slug: "dlf450-vm",
    category: "grilles-et-diffuseurs",
    name: "Diffuseur linéaire DLF450-VM",
    reference: "DLF450-VM",
    image: img("dlf450-vm"),
    summary: "Diffuseur linéaire à fentes avec déflecteurs fixes, pour une intégration discrète dans les murs et faux plafonds.",
    specs: [{ label: "Type", value: "Diffuseur linéaire à fentes, déflecteurs fixes" }],
    uses: ["Distribution d'air dans les bâtiments", "Montage sur plénum"],
    advantages: ["Intégration harmonieuse au mur ou au faux plafond", "Design épuré et finitions discrètes"],
    onRequest: ["Longueur de fente", "Nombre de fentes", "Plage de débit"],
  },
  {
    slug: "dc450-vm",
    category: "grilles-et-diffuseurs",
    name: "Diffuseur carré DC450-VM",
    reference: "DC450-VM",
    image: img("dc450-vm"),
    summary: "Diffuseur plafonnier carré à cônes multiples pour une diffusion de l'air sur quatre directions.",
    specs: [{ label: "Type", value: "Diffuseur carré plafonnier" }],
    uses: ["Distribution d'air dans les bâtiments", "Montage sur plénum"],
    advantages: ["Manœuvre facile", "Léger"],
    onRequest: ["Dimensions minimales", "Dimensions maximales", "Plage de débit"],
  },
  {
    slug: "grille-a-maille",
    category: "grilles-et-diffuseurs",
    name: "Grille de reprise à maille",
    image: img("grille-a-maille"),
    summary: "Grille plafonnière à maille carrée (type nid d'abeille) pour la reprise d'air, à l'aspect discret.",
    specs: [{ label: "Type", value: "Grille à maille carrée pour faux plafond" }],
    uses: ["Reprise d'air", "Intégration en faux plafond"],
    advantages: ["Grande surface de passage d'air", "Aspect discret et uniforme"],
    onRequest: ["Dimensions disponibles", "Plage de débit"],
  },
  {
    slug: "grille-circulaire-protection",
    category: "grilles-et-diffuseurs",
    name: "Grille circulaire de protection",
    image: img("grille-circulaire-protection"),
    summary: "Grille ronde à ailettes avec grillage, pour protéger les entrées et sorties d'air des réseaux circulaires.",
    specs: [{ label: "Type", value: "Grille circulaire à ailettes et grillage" }],
    uses: ["Prise ou rejet d'air en façade", "Extrémité de gaine circulaire"],
    advantages: ["Protection contre les oiseaux et les débris", "Montage simple sur conduit"],
    onRequest: ["Diamètres disponibles", "Plage de débit"],
  },
  {
    slug: "grille-a-ailettes",
    category: "grilles-et-diffuseurs",
    name: "Grille de soufflage et de reprise à ailettes",
    image: img("grille-a-ailettes"),
    summary: "Grille rectangulaire à ailettes avec cadre, pour le soufflage ou la reprise d'air en mural ou sur gaine.",
    specs: [{ label: "Type", value: "Grille rectangulaire à ailettes avec cadre" }],
    uses: ["Soufflage ou reprise d'air", "Montage mural ou sur gaine"],
    advantages: ["Construction robuste", "Adaptée aux locaux techniques et tertiaires"],
    onRequest: ["Dimensions disponibles", "Plage de débit"],
  },
  {
    slug: "grille-pare-pluie",
    category: "grilles-et-diffuseurs",
    name: "Grille pare-pluie",
    image: img("grille-pare-pluie"),
    summary: "Grille à lames inclinées pour les prises et rejets d'air extérieurs, qui limite les entrées d'eau dans le réseau.",
    specs: [{ label: "Type", value: "Grille extérieure à lames inclinées" }],
    uses: ["Prise d'air neuf et rejet d'air en façade", "Locaux techniques"],
    advantages: ["Protection contre la pluie", "Construction métallique durable"],
    onRequest: ["Dimensions disponibles", "Plage de débit"],
  },
  {
    slug: "bouche-circulaire",
    category: "grilles-et-diffuseurs",
    name: "Bouche d'extraction circulaire",
    image: img("bouche-circulaire"),
    summary: "Bouche ronde pour l'extraction ou l'insufflation d'air dans les pièces, à poser sur conduit circulaire.",
    specs: [{ label: "Type", value: "Bouche circulaire" }],
    uses: ["Salles de bain, WC et cuisines", "Ventilation mécanique contrôlée (VMC)"],
    advantages: ["Design discret", "Pose simple sur conduit circulaire"],
    onRequest: ["Diamètres disponibles", "Plage de débit"],
  },

  /* ---------- Hottes ---------- */
  {
    slug: "hdc450-im-vm",
    category: "hottes-de-cuisine",
    name: "Hotte murale HDC450/IM-VM",
    reference: "HDC450/IM-VM",
    image: img("hdc450-im-vm"),
    summary: "Hotte de cuisine professionnelle murale pour l'extraction des fumées et vapeurs chaudes.",
    specs: [{ label: "Type", value: "Hotte murale" }],
    uses: ["Extraction des fumées et vapeurs chaudes", "Installation murale"],
    advantages: ["Faible consommation", "Fonctionnement silencieux"],
    onRequest: ["Dimensions (L × l × H)", "Matériau", "Sortie"],
  },
  {
    slug: "hdc700-ip-vm",
    category: "hottes-de-cuisine",
    name: "Hotte plafonnière HDC700/IP-VM",
    reference: "HDC700/IP-VM",
    image: img("hdc700-ip-vm"),
    summary: "Hotte centrale plafonnière pour îlots de cuisson, avec captation sur toute la surface.",
    specs: [{ label: "Type", value: "Hotte plafonnière (îlot central)" }],
    uses: ["Extraction des fumées et vapeurs chaudes", "Installation plafonnière"],
    advantages: ["Faible consommation", "Fonctionnement silencieux"],
    onRequest: ["Dimensions (L × l × H)", "Matériau", "Sortie"],
  },

  /* ---------- Supports ---------- */
  {
    slug: "sm6p-vm",
    category: "supports-metalliques",
    name: "Support métallique 6 pièces SM6P-VM",
    reference: "SM6P-VM",
    image: img("sm6p-vm"),
    summary: "Kit de support renforcé en 6 pièces pour la suspension des unités extérieures de climatiseur.",
    specs: [{ label: "Composition", value: "6 pièces" }],
    uses: ["Support des unités extérieures de climatiseur", "Fixation murale"],
    advantages: ["Traitement anticorrosion", "Installation rapide"],
    onRequest: ["Profondeur", "Poids maximal supporté"],
  },
  {
    slug: "sm4p-vm",
    category: "supports-metalliques",
    name: "Support métallique 4 pièces SM4P-VM",
    reference: "SM4P-VM",
    image: img("sm4p-vm"),
    summary: "Kit de support en 4 pièces pour la fixation murale des unités extérieures de climatiseur.",
    specs: [{ label: "Composition", value: "4 pièces" }],
    uses: ["Support des unités extérieures de climatiseur", "Fixation murale"],
    advantages: ["Traitement anticorrosion", "Installation rapide"],
    onRequest: ["Profondeur", "Poids maximal supporté"],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProduct(category: string, slug: string) {
  return products.find((p) => p.category === category && p.slug === slug);
}

export function productsOf(category: string) {
  return products.filter((p) => p.category === category);
}

export function productHref(p: Product) {
  return `/produits/${p.category}/${p.slug}`;
}
