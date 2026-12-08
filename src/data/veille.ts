export interface VeilleSynthesis {
  id: string;
  title: string;
  category: ".NET & Desktop" | "Web & Architecture" | "Cybersécurité";
  date: string;
  source: string;
  url: string;
  summary: string;
  takeaway: string;
}

export const veilleTheme = {
  title:
    "Développement applicatif moderne (.NET / Web) & Cybersécurité des applications",
  rationale:
    "En BTS SIO option SLAM, je m'intéresse particulièrement à l'évolution des frameworks applicatifs (C# / .NET 10 côté desktop et API, Next.js / React côté web) et à l'intégration de la sécurité dès la conception (authentification, validation des entrées, protection contre les failles courantes).",
  methodology: [
    {
      label: "Agrégation quotidienne",
      detail:
        "Consultation régulière de Hacker News, du blog officiel .NET, de MDN Web Docs et des bulletins CERT-FR / ANSSI.",
    },
    {
      label: "Mise en pratique",
      detail:
        "Application directe des découvertes dans mes projets : API REST & WPF chez ID Conseils, durcissement de ce portfolio et participation au CTF « Passe ton hack d'abord ».",
    },
    {
      label: "Synthèse & capitalisation",
      detail:
        "Rédaction de fiches courtes ci-dessous reliant chaque sujet aux compétences du référentiel BTS SIO (blocs 1, 2 et 3).",
    },
  ],
};

export const veilleSyntheses: VeilleSynthesis[] = [
  {
    id: "dotnet-10-api-wpf",
    title: ".NET 10, API REST et clients desktop WPF asynchrones",
    category: ".NET & Desktop",
    date: "Juillet 2026",
    source: "Microsoft Learn — .NET Documentation",
    url: "https://learn.microsoft.com/fr-fr/dotnet/",
    summary:
      "L'écosystème .NET moderne combine des API REST minimalistes documentées via OpenAPI / Scalar et des interfaces WPF structurées en MVVM avec appels async/await non bloquants.",
    takeaway:
      "Mis en œuvre lors de mon stage chez ID Conseils : remplacement des données mock par une API testée sous Scalar, gestion des statuts HTTP (BadRequest, 404) et appels asynchrones pour garder l'UI fluide.",
  },
  {
    id: "owasp-auth-input-validation",
    title: "Sécurité des applications web : sessions, validation et durcissement",
    category: "Cybersécurité",
    date: "Novembre 2026",
    source: "OWASP Top 10 & MDN Web Security",
    url: "https://owasp.org/www-project-top-ten/",
    summary:
      "Au-delà de l'authentification par JWT, la sécurisation d'une application exige une révocation côté serveur, des en-têtes HTTP (CSP, X-Frame-Options, nosniff), un contrôle strict des chemins de fichiers (anti-Path Traversal) et un rate-limiting anti brute-force.",
    takeaway:
      "Appliqué directement sur l'espace d'administration de ce portfolio : validation Zod, comparaison constant-time, révocation de session en PostgreSQL et blocage des tentatives répétées.",
  },
  {
    id: "nextjs-rsc-server-actions",
    title: "Next.js App Router & React 19 : Server Components et Server Actions",
    category: "Web & Architecture",
    date: "Octobre 2026",
    source: "Next.js Documentation",
    url: "https://nextjs.org/docs",
    summary:
      "Le modèle Server Components réduit le JavaScript envoyé au navigateur en exécutant la logique d'accès aux données côté serveur, tandis que les Server Actions simplifient les mutations typées avec validation serveur.",
    takeaway:
      "Utilisé sur l'architecture de ce portfolio pour rendre les pages de projets, rapports et flux de veille côté serveur avec mise en cache incrémentale (ISR).",
  },
  {
    id: "anssi-certfr-ctf",
    title: "Cybersécurité défensive, veille vulnérabilités et culture CTF",
    category: "Cybersécurité",
    date: "Février 2026",
    source: "CERT-FR / ANSSI & COMCYBER",
    url: "https://www.cert.ssi.gouv.fr/",
    summary:
      "Le suivi des avis de sécurité du CERT-FR et l'entraînement via des challenges Capture The Flag permettent de comprendre concrètement les mécanismes d'exploitation (web, crypto, forensics) pour mieux défendre les applications.",
    takeaway:
      "Expérimenté en équipe lors de l'édition 2026 de « Passe ton hack d'abord » (COMCYBER × Éducation nationale) et relié au Bloc 3 Cybersécurité du BTS SIO.",
  },
];
