import type { IconName } from "@/components/icons";

export type Service = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  points: string[];
  image: string;
  icon: IconName;
};

export const services: Service[] = [
  {
    slug: "fabrication",
    name: "Fabrication et vente en gros",
    tagline: "Des composants précis, prêts à poser.",
    description:
      "Dans notre usine de Douala-Japoma, nous fabriquons gaines, accessoires, caissons, hottes et supports en acier galvanisé, inox ou aluminium. Nous livrons installateurs, revendeurs et maîtres d'ouvrage, à l'unité comme en gros volume.",
    points: ["Gaines rectangulaires et circulaires", "Pièces spéciales selon plans", "Stock permanent d'accessoires"],
    image: "/images/categories/gaines.webp",
    icon: "factory",
  },
  {
    slug: "etudes-techniques",
    name: "Études techniques et conseil",
    tagline: "De l'idée à la mise en service.",
    description:
      "Nous vous accompagnons dès la conception : dimensionnement des réseaux, calcul des pertes de charge, choix des équipements. Maître d'œuvre ou installateur, vous anticipez les contraintes du chantier et optimisez vos coûts de matière.",
    points: ["Dimensionnement des réseaux", "Calcul des pertes de charge", "Choix des équipements"],
    image: "/images/services/etudes-techniques.webp",
    icon: "ruler",
  },
  {
    slug: "calorifugeage",
    name: "Calorifugeage",
    tagline: "Maîtrisez vos flux, gagnez en efficacité énergétique.",
    description:
      "Nous isolons vos tuyauteries et gaines de ventilation avec des isolants performants (laine de roche, laine de verre, Armaflex), protégés par une finition en tôle d'aluminium ou galvanisée. Résultat : moins de pertes thermiques, pas de condensation et des équipements protégés de la corrosion.",
    points: ["Laine de roche, laine de verre, Armaflex", "Finition aluminium ou galvanisée", "Protection contre la condensation"],
    image: "/images/services/calorifugeage.webp",
    icon: "thermometer",
  },
  {
    slug: "nettoyage-des-conduits",
    name: "Nettoyage des conduits",
    tagline: "Respirez un air pur, optimisez vos performances.",
    description:
      "Poussières et micro-organismes accumulés dans les gaines nuisent à la santé des occupants et font surconsommer vos équipements. Nos techniciens interviennent par brossage et aspiration de haute précision pour éliminer les polluants à la source.",
    points: ["Brossage et aspiration haute précision", "Air intérieur assaini", "Conformité aux normes d'hygiène"],
    image: "/images/services/nettoyage-conduits.webp",
    icon: "wind",
  },
  {
    slug: "flocage-coupe-feu",
    name: "Flocage coupe-feu",
    tagline: "Une protection incendie invisible, mais infaillible.",
    description:
      "Nous projetons un flocage coupe-feu qui ralentit la propagation des flammes et préserve l'intégrité des structures (acier, béton ou bois) pendant une durée déterminée en cas de sinistre. Le flocage améliore aussi l'isolation thermique et acoustique.",
    points: ["Protection passive des structures", "Isolation thermique et acoustique", "Mise en conformité réglementaire"],
    image: "/images/services/flocage-coupe-feu.webp",
    icon: "flame",
  },
  {
    slug: "location-echafaudages",
    name: "Location d'échafaudages",
    tagline: "La sécurité en hauteur, sans compromis.",
    description:
      "Pour vos travaux en façade ou en intérieur de grande hauteur, nous louons des échafaudages modulables, robustes et conformes aux règles de sécurité. Faciles à monter et à déplacer, ils restent stables même dans les configurations complexes.",
    points: ["Structures modulables et vérifiées", "Montage et déplacement faciles", "Coûts de chantier maîtrisés"],
    image: "/images/services/echafaudages.webp",
    icon: "layers",
  },
  {
    slug: "location-outils",
    name: "Location d'outils et de machines",
    tagline: "Le matériel de pointe, quand vous en avez besoin.",
    description:
      "Inutile d'investir dans un parc machines coûteux : plieuse, rouleuse, bordeuse… nous mettons à votre disposition les outils professionnels indispensables à vos chantiers de ventilation, parfaitement entretenus.",
    points: ["Plieuses, rouleuses, bordeuses", "Matériel entretenu et contrôlé", "Location à la durée du chantier"],
    image: "/images/services/location-outils.webp",
    icon: "wrench",
  },
];

export type Application = {
  slug: string;
  name: string;
  short: string;
  description: string;
  products: string[];
  image: string;
  icon: IconName;
};

export const applications: Application[] = [
  {
    slug: "industrie",
    name: "Industrie",
    short: "Captage des polluants et ventilation des ateliers.",
    description:
      "Les sites industriels doivent évacuer particules, chaleur, gaz, fumées et vapeurs de solvants. Nos solutions captent les substances nocives au point d'émission et renouvellent l'air de toute la zone. Pour ventiler un atelier ou refroidir des serveurs, nos caissons et réseaux de grande section assurent la continuité des processus tout en protégeant les opérateurs.",
    products: ["Gaines de grande section", "Caissons de ventilation", "Pièces spéciales"],
    image: "/images/applications/industrie.webp",
    icon: "factory",
  },
  {
    slug: "residentiel",
    name: "Résidentiel",
    short: "Un air sain et un confort thermique toute l'année.",
    description:
      "Maisons individuelles ou immeubles collectifs : nos caissons double flux associés à un réseau de gaines étanches renouvellent l'air intérieur en continu, discrètement, en éliminant humidité et polluants. En récupérant les calories de l'air extrait, ils améliorent aussi la performance énergétique du bâtiment.",
    products: ["Caissons double flux", "Gaines circulaires", "Grilles et diffuseurs"],
    image: "/images/applications/residentiel.webp",
    icon: "home",
  },
  {
    slug: "tertiaire",
    name: "Tertiaire",
    short: "Bureaux et commerces : productivité et confort.",
    description:
      "Dans les bureaux et commerces, la qualité de l'air influence directement la productivité et l'accueil. Nos réseaux s'intègrent dans les faux plafonds ou s'affichent pour un style industriel. Nos grilles et diffuseurs assurent une diffusion homogène et silencieuse, et aident à réguler le taux de CO₂.",
    products: ["Diffuseurs linéaires et carrés", "Gaines rectangulaires", "Caissons simple flux"],
    image: "/images/applications/tertiaire.webp",
    icon: "building",
  },
  {
    slug: "sante-et-etablissements-publics",
    name: "Santé et établissements publics",
    short: "Écoles, hôpitaux, salles de sport : une hygiène irréprochable.",
    description:
      "Écoles, salles de sport et centres de santé exigent des débits et une filtration stricts pour limiter les contaminations. Nos produits gèrent les flux importants des établissements recevant du public. Grâce à l'étanchéité de nos accessoires, l'air ne stagne pas et les bactéries ne prolifèrent pas.",
    products: ["Réseaux étanches", "Registres d'équilibrage", "Caissons double flux"],
    image: "/images/applications/sante.webp",
    icon: "heart",
  },
  {
    slug: "restauration",
    name: "Restauration et cuisines professionnelles",
    short: "Hygiène et sécurité incendie en cuisine.",
    description:
      "La restauration impose une maîtrise totale des flux d'air pour respecter les normes d'hygiène et de sécurité incendie. Nos hottes sur mesure et nos extracteurs captent immédiatement fumées, graisses et odeurs. La dépression contrôlée empêche les effluves d'atteindre la salle et assainit l'environnement de travail.",
    products: ["Hottes murales et centrales", "Caissons d'extraction", "Gaines galvanisées"],
    image: "/images/applications/restauration.webp",
    icon: "chef",
  },
  {
    slug: "climatisation",
    name: "Climatisation",
    short: "Réseaux isolés et supports pour groupes de condensation.",
    description:
      "Les systèmes de climatisation demandent un réseau pour distribuer l'air frais et des supports pour porter les groupes de condensation. Nos gaines étanches et isolées transportent l'air en limitant pertes et bruit. Nos supports métalliques protègent les unités extérieures et les surélèvent contre la corrosion.",
    products: ["Gaines isolées", "Supports métalliques", "Diffuseurs"],
    image: "/images/applications/climatisation.webp",
    icon: "snowflake",
  },
];

export const strengths: { title: string; text: string; icon: IconName; image: string }[] = [
  {
    title: "Qualité des produits",
    text: "Des gaines, accessoires et caissons conformes aux normes en vigueur, contrôlés à chaque étape de la fabrication.",
    icon: "shield",
    image: "/images/atouts/qualite.webp",
  },
  {
    title: "Réactivité « zéro blocage »",
    text: "Une chaîne de production automatisée et un stock permanent d'accessoires pour livrer vos commandes urgentes dans des délais records.",
    icon: "zap",
    image: "/images/atouts/reactivite.webp",
  },
  {
    title: "Personnalisation et précision",
    text: "Chaque projet est unique : nous adaptons dimensions, épaisseurs et finitions à vos contraintes de chantier, au millimètre.",
    icon: "ruler",
    image: "/images/atouts/personnalisation.webp",
  },
  {
    title: "Innovation",
    text: "Une équipe forte de plus de 25 ans d'expérience cumulée, qui intègre les technologies modernes d'isolation acoustique et d'efficacité énergétique.",
    icon: "lightbulb",
    image: "/images/atouts/innovation.webp",
  },
  {
    title: "Service client",
    text: "Une équipe dédiée vous accompagne à chaque étape, du conseil technique au service après-vente.",
    icon: "headset",
    image: "/images/atouts/client.webp",
  },
  {
    title: "Commande et livraison",
    text: "Commandez simplement par téléphone, WhatsApp ou e-mail : nous livrons rapidement sur vos chantiers.",
    icon: "truck",
    image: "/images/atouts/livraison.webp",
  },
];

/** Valeurs de l'entreprise, dans l'ordre du schéma « Logo valeur » fourni par le client. */
export const values: { title: string; text: string; icon: IconName }[] = [
  { title: "Qualité", text: "Des produits fiables, durables et conformes aux normes techniques en vigueur, contrôlés à chaque étape de la fabrication.", icon: "award" },
  { title: "Professionnalisme", text: "Une équipe qualifiée qui vous conseille avec sérieux et respecte ses engagements, du devis à la livraison.", icon: "users" },
  { title: "Précision", text: "Des pièces fabriquées au millimètre près, conformes à vos plans et prêtes à poser sur le chantier.", icon: "target" },
  { title: "Sécurité", text: "La sécurité des occupants, des installateurs et de nos équipes, ainsi que le respect des normes de sécurité incendie.", icon: "shield" },
  { title: "Rigueur", text: "Le respect des délais, des spécifications techniques et de nos engagements contractuels.", icon: "ruler" },
  { title: "Fiabilité", text: "Des solutions durables et un service après-vente réactif sur lesquels vous pouvez compter dans la durée.", icon: "checkCircle" },
];

export const processSteps: { title: string; text: string; icon: IconName }[] = [
  { title: "Expression du besoin", text: "Vous nous transmettez vos plans, dimensions ou simplement votre projet.", icon: "message" },
  { title: "Étude et devis", text: "Nos techniciens dimensionnent la solution et vous adressent un devis détaillé.", icon: "file" },
  { title: "Fabrication", text: "Vos pièces sont fabriquées dans notre usine de Douala-Japoma.", icon: "factory" },
  { title: "Livraison", text: "Nous livrons sur votre chantier, dans les délais convenus.", icon: "truck" },
];

export const clients = [
  { name: "BUNS", logo: "/images/clients/buns.webp", since: "Plus de 3 ans de collaboration" },
  { name: "FCEMI SARL", logo: "/images/clients/fcemi.webp", since: "Plus de 3 ans de collaboration" },
  { name: "SAGI RCA", logo: "/images/clients/sagi.webp", since: "Plus de 2 ans de collaboration" },
  { name: "ECONES", logo: "/images/clients/econes.webp", since: "Plus de 2 ans de collaboration" },
  { name: "SCE – Smart Consulting Engineering", logo: "/images/clients/sce.webp", since: "Partenaire" },
];

export const stats = [
  { value: 2022, suffix: "", label: "Année de création" },
  { value: 25, suffix: "+", label: "Ans d'expérience cumulée" },
  { value: 5, suffix: "", label: "Gammes de produits" },
  { value: 3, suffix: "", label: "Sites au Cameroun" },
];
