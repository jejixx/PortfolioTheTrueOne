import fs from "fs";
import path from "path";
import type { Stage } from "@/types";

const img = (file: string) => `/images/stages/${file}`;

const IMAGE_SIGNATURES = [
  [0x89, 0x50, 0x4e, 0x47], // PNG
  [0xff, 0xd8, 0xff], // JPEG
  [0x52, 0x49, 0x46, 0x46], // WEBP (RIFF)
] as const;

function isValidImageFile(filePath: string): boolean {
  if (!fs.existsSync(filePath)) return false;

  const stat = fs.statSync(filePath);
  if (stat.size < 100) return false;

  const header = fs.readFileSync(filePath).subarray(0, 4);
  if (header[0] === 0x3c && header[1] === 0x21) return false; // HTML "<!"

  return IMAGE_SIGNATURES.some((sig) =>
    sig.every((byte, index) => header[index] === byte),
  );
}

function publicImagePath(src: string): string {
  return path.join(process.cwd(), "public", src.replace(/^\//, ""));
}

export const stages: Stage[] = [
  {
    slug: "stage-3e-up-kalidea",
    company: "Up | Kalidea",
    position: "Stage d'observation — 3ème D",
    location: "Joinville-le-Pont (94)",
    startDate: "2019-06-10",
    endDate: "2019-06-14",
    duration: "1 semaine",
    technologies: ["HTML", "CSS", "JavaScript", "Git"],
    shortDescription:
      "Stage d'observation en 3ème D chez Up | Kalidea (Groupe UP) — découverte du numérique éducatif et du développement web.",
    companyContext:
      "Up | Kalidea est une entité du Groupe UP, acteur de l'éducation et du numérique scolaire. J'ai effectué mon stage d'observation au sein de cette structure afin de découvrir le fonctionnement d'une entreprise du secteur informatique et les métiers liés au développement. Mon rapport complet (Groupe UP, Kalidea, déroulement de la semaine) est publié sur Google Sites avec toutes les illustrations.",
    missions: [
      "Découverte du Groupe UP : historique, organisation et objectifs du groupe",
      "Immersion chez Up | Kalidea : présentation de l'activité et des équipes",
      "Initiation au développement web et aux bonnes pratiques de code",
      "Participation à des exercices d'intégration et de découverte des outils numériques",
      "Collaboration en équipe avec communication à distance",
      "Rédaction d'un compte rendu de stage (Google Sites) avec illustrations",
    ],
    competences: [
      "B1.4 — Travailler en mode projet",
      "B2.1 — Concevoir et développer une solution applicative (initiation)",
      "B1.5 — Mettre à disposition des utilisateurs un service informatique (notions)",
    ],
    bilan:
      "Ce stage d'observation en 3ème D m'a permis de confirmer mon intérêt pour l'informatique. J'ai découvert le monde professionnel du numérique éducatif, le travail en équipe à distance et les bases du développement web. Les ressentis et le déroulé détaillé de ma semaine sont consignés dans mon rapport Google Sites — une expérience formatrice que je mets aujourd'hui en perspective dans ma formation BTS SIO.",
    deliverables: [
      {
        title: "Rapport de stage (Google Sites)",
        description:
          "Site de présentation structuré en trois parties : Groupe UP, Up | Kalidea et Mon Stage — avec illustrations et bilan personnel.",
      },
      {
        title: "Exercices web",
        description:
          "Travaux d'initiation HTML/CSS et découverte des bonnes pratiques de code en binôme.",
      },
    ],
    reportUrl: "https://sites.google.com/view/stagematthias/accueil",
    image: img("kalidea-logo.svg"),
    imageAlt: "Logo Up | Kalidea — stage d'observation Matthias Colin, 3ème D",
  },
  {
    slug: "stage-idconseil",
    company: "ID Conseils",
    position: "Stagiaire développeur — BTS SIO SLAM",
    location: "55 Rue de l'Église, 01570 Feillens",
    startDate: "2026-06-01",
    endDate: "2026-07-03",
    duration: "5 semaines",
    technologies: ["C#", "WPF", ".NET 10", "Syncfusion", "Microsoft 365"],
    shortDescription:
      "Stage BTS SIO chez ID Conseils (Feillens) — application desktop WPF de gestion des abonnements Microsoft 365 avec API finalisée, gestion des erreurs HTTP et méthodes asynchrones.",
    companyContext:
      "ID Conseils (SARL) est une entreprise de services informatiques basée au 55 Rue de l'Église, 01570 Feillens, qui accompagne ses clients depuis 2004 pour la maintenance et l'évolution de leurs systèmes informatiques. Dans le cadre de mon stage BTS SIO (option SLAM), j'ai développé une application desktop WPF (.NET 10, Syncfusion) pour la gestion des abonnements Microsoft 365 : tableau de bord, gestion des clients, gestion des abonnements, facturation et page Rapprochement dédiée aux factures fournisseurs. Une maquette mock de l'ensemble des écrans à produire guidait le développement.",
    missions: [
      "Semaine 1 — Prise en main WPF/C#, Syncfusion, tableau de bord (UserControls, KPI, graphiques)",
      "Semaine 2 — Back-end : événements, services, DTO ; écran Clients presque terminé (SfDataGrid, CRUD)",
      "Semaine 3 — Finalisation des écrans Clients, Détail client, Abonnements, Facturation ; préparation API",
      "Semaine 4 — Création de l'API, tests via Scalar, remplacement des services WPF et journalisation console",
      "Semaine 5 — Finalisation de l'API, gestion des erreurs HTTP, passage en async/await et validation des cas d'échec",
      "Développement de la page Rapprochement (factures fournisseurs) et intégration des données réelles",
      "Documentation du travail réalisé (captures d'écran, fiches récap hebdomadaires)",
    ],
    competences: [
      "B1.2 — Répondre aux incidents et aux demandes d'assistance et d'évolution",
      "B1.4 — Travailler en mode projet",
      "B1.5 — Mettre à disposition des utilisateurs un service informatique",
      "B2.1 — Concevoir et développer une solution applicative (WPF / Syncfusion / C#)",
      "B2.2 — Assurer la maintenance corrective ou évolutive d'une solution applicative",
      "B2.3 — Gérer les données (DTO et API REST)",
    ],
    bilan:
      "Stage BTS SIO réalisé chez ID Conseils (juin–juillet 2026). Semaine 1 : tableau de bord WPF (Syncfusion, mock). Semaine 2 : mise en place du back-end (événements, services, DTO) et développement de l'écran Clients. Semaine 3 : finalisation des écrans Clients, Détail client, Abonnements, Facturation et préparation d'une API pour remplacer les données mock. Semaine 4 : création de l'API, utilisation de Scalar pour tester les requêtes GET, POST, PUT et DELETE, mise en place d'une journalisation console et remplacement progressif des services WPF. Semaine 5 : finalisation de l'API, gestion des erreurs HTTP, traitement des cas de type BadRequest et passage en async/await pour garder une interface réactive. Le projet m'a permis de consolider le pattern MVVM et de mieux comprendre l'intégration d'une application desktop avec une source de données réelle.",
    deliverables: [
      {
        title: "Maquette WPF — écrans à produire (mock)",
        description:
          "Cahier des écrans : tableau de bord, clients, détail client, abonnements, facturation, rapprochement (.NET 10, Syncfusion).",
      },
      {
        title: "Tableau de bord WPF — semaine 1",
        description:
          "Premier écran fonctionnel : menu latéral, cartes KPI, graphiques Syncfusion (données mock v1.0.0).",
      },
      {
        title: "Écrans métier terminés — semaine 3",
        description:
          "Pages Clients, Détail client, Client abonnements, Facturation finalisées ; préparation API en cours.",
      },
      {
        title: "API et tests de la semaine 4",
        description:
          "Mise en place de l'API, tests GET/POST/PUT/DELETE via Scalar, journalisation console et branchement des services WPF.",
      },
      {
        title: "Gestion d'erreurs et asynchrone — semaine 5",
        description:
          "API finalisée, gestion des erreurs HTTP (BadRequest, réponses d'échec) et méthodes passées en async/await pour éviter le blocage.",
      },
      {
        title: "Fiches récapitulatives hebdomadaires",
        description:
          "Comptes rendus semaine 1, 2, 3, 4 et 5 (docs/rapport-semaine-1-idconseils.md, docs/rapport-semaine-2-idconseils.md, docs/rapport-semaine-3-idconseils.md, docs/rapport-semaine-4-idconseils.md, docs/rapport-semaine-5-idconseils.md).",
      },
    ],
    reportLinks: [
      {
        week: "Semaine 1",
        title: "Découverte de WPF et premiers écrans",
        url: "/rapports/rapport-semaine-1-idconseils",
      },
      {
        week: "Semaine 2",
        title: "Back-end, DTO et écran Clients",
        url: "/rapports/rapport-semaine-2-idconseils",
      },
      {
        week: "Semaine 3",
        title: "Finalisation des écrans métier",
        url: "/rapports/rapport-semaine-3-idconseils",
      },
      {
        week: "Semaine 4",
        title: "Création de l'API et tests Scalar",
        url: "/rapports/rapport-semaine-4-idconseils",
      },
      {
        week: "Semaine 5",
        title: "API finalisée, gestion des erreurs et asynchronisme",
        url: "/rapports/rapport-semaine-5-idconseils",
      },
    ],
    weeklyProgress: [
      {
        week: "Semaine 1",
        title: "Prise en main du projet et tableau de bord",
        summary:
          "Découverte de l'entreprise, prise en main de WPF et création du premier écran fonctionnel avec KPI et graphiques Syncfusion.",
        focus: [
          "Découverte XAML, UserControls et maquette client",
          "Mise en place du tableau de bord mock",
          "Validation du design et des composants Syncfusion",
        ],
      },
      {
        week: "Semaine 2",
        title: "Architecture métier et écran Clients",
        summary:
          "Mise en place des services, DTO et événements pour structurer la logique de la gestion des clients et avancer sur l'écran Clients.",
        focus: [
          "Services C# et séparation des responsabilités",
          "Écran Clients avec grille et outils CRUD",
          "Préparation du passage liste → détail client",
        ],
      },
      {
        week: "Semaine 3",
        title: "Finalisation des écrans métier",
        summary:
          "Clôture des pages d'information client, abonnements et facturation pour stabiliser l’application avant l’intégration API.",
        focus: [
          "Finalisation Détail client et facturation",
          "Préparation des données pour la couche API",
          "Refonte de l’architecture pour faciliter les évolutions",
        ],
      },
      {
        week: "Semaine 4",
        title: "Création de l’API et tests fonctionnels",
        summary:
          "Mise en place de l’API REST, tests via Scalar, remplacement progressif des services mock et journalisation des requêtes.",
        focus: [
          "Endpoints GET, POST, PUT et DELETE",
          "Contrôle des réponses serveur et journalisation",
          "Branchement progressif dans le WPF",
        ],
      },
      {
        week: "Semaine 5",
        title: "Stabilisation, gestion des erreurs et finalisation",
        summary:
          "Finalisation du service, gestion des cas d’échec HTTP, passage en async/await et validation du bon comportement de l’application en situation réelle.",
        focus: [
          "Gestion des réponses BadRequest et erreurs réseau",
          "Sécurisation des appels asynchrones",
          "Validation du projet avant bilan final",
        ],
      },
    ],
    oralHighlights: [
      "Projet professionnel concret : application WPF de gestion des abonnements Microsoft 365 pour une structure informatique locale.",
      "Transition d’un prototype mock vers une architecture plus réaliste avec API, services et logique métier.",
      "Mise en avant des compétences BTS SIO : interface, code métier, tests, gestion des erreurs et documentation technique.",
    ],
    gallery: [
      {
        src: img("idconseil/00-maquette-ecrans-mock.png"),
        alt: "Maquette WPF — gestion des abonnements Microsoft 365 (mock) — 6 écrans à produire",
      },
      {
        src: img("idconseil/01-tableau-de-bord-semaine1.png"),
        alt: "Tableau de bord WPF — semaine 1, première implémentation (ID Conseils)",
      },
      {
        src: img("idconseil/02-page-detail-client-semaine2.jpg"),
        alt: "Détail client — semaine 2, fiche client et structure de navigation",
      },
      {
        src: img("idconseil/03-page-clients-semaine2.jpg"),
        alt: "Écran Clients — semaine 2, grille SfDataGrid et actions CRUD",
      },
      {
        src: img("idconseil/04-souspage-client-detail-clients-semaine3.jpg"),
        alt: "Sous-page Détail client — semaine 3, onglets d'information client finalisés",
      },
      {
        src: img("idconseil/05-page-client-abonnements-semaine3.jpg"),
        alt: "Client abonnements — semaine 3, vue globale des abonnements Microsoft 365",
      },
      {
        src: img("idconseil/06-page-facturation-semaine-3.jpg"),
        alt: "Facturation — semaine 3, suivi des factures client et fournisseur",
      },
      {
        src: img("idconseil/07-page-admin-semaine4.jpg"),
        alt: "Page admin — semaine 4, vue de suivi et de validation des retours API",
      },
      {
        src: img("idconseil/08-journalisation-semaine4.jpg"),
        alt: "Journalisation console — semaine 4, confirmation du chargement des requêtes API",
      },
      {
        src: img("idconseil/09-api-scalar-semaine4.jpg"),
        alt: "Page Scalar — semaine 4, tests des retours API avec GET, POST, PUT et DELETE",
      },
      {
        src: img("idconseil/10-dashboard-request-error-semaine5jpg.jpg"),
        alt: "Dashboard WPF — semaine 5, erreur de récupération des données depuis l'API",
      },
      {
        src: img("idconseil/11-api-supprimerCliendId-semaine5.jpg"),
        alt: "API — semaine 5, suppression du client numéro 1 côté serveur",
      },
      {
        src: img("idconseil/12-supprimerClindId-deja-supprimer-semaine5.jpg"),
        alt: "Application WPF — semaine 5, suppression du client numéro 1 avec erreur car il n'existe plus",
      },
    ],
    image: img("idconseil-logo.jpg"),
    imageAlt:
      "Logo ID Conseils — stage BTS SIO, application WPF de gestion d'abonnements Microsoft 365",
  },
];

export function getStageBySlug(slug: string): Stage | undefined {
  return stages.find((s) => s.slug === slug);
}

export type StageGalleryItem = {
  src: string;
  alt: string;
  available: boolean;
};

/** Galerie : tous les slots déclarés, avec indicateur de fichier disponible */
export function getStageGalleryItems(stage: Stage): StageGalleryItem[] {
  if (!stage.gallery) return [];

  return stage.gallery.map((item) => ({
    ...item,
    available: isValidImageFile(publicImagePath(item.src)),
  }));
}

/** Galerie : uniquement les fichiers image valides présents dans public/ */
export function getAvailableGallery(
  stage: Stage,
): NonNullable<Stage["gallery"]> {
  return getStageGalleryItems(stage)
    .filter((item) => item.available)
    .map(({ src, alt }) => ({ src, alt }));
}

export function getStageHeroImage(stage: Stage): string {
  const candidates = [
    stage.image,
    ...(stage.gallery?.map((g) => g.src) ?? []),
    img("stage-placeholder.svg"),
  ].filter((src): src is string => Boolean(src));

  for (const src of candidates) {
    const filePath = publicImagePath(src);
    if (src.endsWith(".svg") && fs.existsSync(filePath)) return src;
    if (isValidImageFile(filePath)) return src;
  }

  return img("stage-placeholder.svg");
}
