import type { Competence, CompetenceBloc } from "@/types";
import { siteConfig } from "@/config/site";

export const blocLabels: Record<CompetenceBloc, string> = {
  1: "Bloc 1 — Support et mise à disposition de services informatiques",
  2: "Bloc 2 — SLAM — Conception et développement d'applications",
  3: "Bloc 3 — Cybersécurité des services informatiques",
};

export const competences: Competence[] = [
  {
    id: "b1-1",
    bloc: 1,
    code: "B1.1",
    label: "Gérer le patrimoine informatique",
    description:
      "Recenser et documenter les ressources matérielles, logicielles et les dépôts de code.",
    level: 60,
    relatedSkills: ["Git / GitHub", "Gitea", "Documentation"],
  },
  {
    id: "b1-2",
    bloc: 1,
    code: "B1.2",
    label: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
    description:
      "Diagnostiquer les anomalies (erreurs HTTP, bugs applicatifs), corriger et tracer les interventions.",
    level: 65,
    relatedSkills: ["Journalisation", "Tests Scalar", "Débogage"],
  },
  {
    id: "b1-3",
    bloc: 1,
    code: "B1.3",
    label: "Développer la présence en ligne de l'organisation",
    description:
      "Concevoir, déployer et référencer des sites web accessibles (SEO, Open Graph, responsive).",
    level: 75,
    relatedSkills: ["Next.js", "Tailwind CSS", "SEO / Open Graph"],
  },
  {
    id: "b1-4",
    bloc: 1,
    code: "B1.4",
    label: "Travailler en mode projet",
    description:
      "Planifier les tâches, versionner en équipe et livrer des jalons hebdomadaires documentés.",
    level: 75,
    relatedSkills: ["Méthodes Agile", "Git / Gitea", "Rapports hebdomadaires"],
  },
  {
    id: "b1-5",
    bloc: 1,
    code: "B1.5",
    label: "Mettre à disposition des utilisateurs un service informatique",
    description:
      "Déployer, tester et maintenir un service applicatif en production (Vercel, CI/CD, validation).",
    level: 70,
    relatedSkills: ["Next.js / Vercel", "WPF (.NET 10)", "Tests d'intégration"],
  },
  {
    id: "b1-6",
    bloc: 1,
    code: "B1.6",
    label: "Organiser son développement professionnel",
    description:
      "Mettre en place une veille technologique structurée et valoriser son parcours via un portfolio.",
    level: 75,
    relatedSkills: ["Veille technologique", "Portfolio E5/E6", "Auto-formation"],
  },
  {
    id: "b2-1",
    bloc: 2,
    code: "B2.1",
    label: "Concevoir et développer une solution applicative",
    description:
      "Concevoir l'architecture (MVVM, App Router, couches métier) et développer des interfaces desktop et web.",
    level: 72,
    relatedSkills: ["C# / WPF (.NET 10)", "Syncfusion", "Next.js / TypeScript", "PHP"],
  },
  {
    id: "b2-2",
    bloc: 2,
    code: "B2.2",
    label: "Assurer la maintenance corrective ou évolutive d'une solution applicative",
    description:
      "Faire évoluer un existant (EasyTwoDrive), migrer du mock vers une API REST, gérer l'asynchrone et les erreurs.",
    level: 68,
    relatedSkills: ["async / await", "Gestion d'erreurs HTTP", "Refactoring"],
  },
  {
    id: "b2-3",
    bloc: 2,
    code: "B2.3",
    label: "Gérer les données",
    description:
      "Modéliser des bases relationnelles, concevoir des DTO et manipuler les données via SQL et API REST.",
    level: 65,
    relatedSkills: ["SQL / MySQL", "PostgreSQL", "API REST / DTO"],
  },
  {
    id: "b3-1",
    bloc: 3,
    code: "B3.1",
    label: "Protéger les données à caractère personnel et contrôler les accès",
    description:
      "Sécuriser l'authentification, la révocation de sessions, la journalisation et les accès aux données sensibles.",
    level: 60,
    relatedSkills: ["JWT / Sessions PostgreSQL", "Contrôle d'accès", "RGPD"],
  },
  {
    id: "b3-2",
    bloc: 3,
    code: "B3.2",
    label: "Assurer la cybersécurité d'une solution applicative et de son développement",
    description:
      "Prévenir les vulnérabilités courantes (XSS, Path Traversal, brute-force, en-têtes CSP) et pratiquer le CTF.",
    level: 62,
    relatedSkills: ["Validation Zod", "En-têtes HTTP / CSP", "CTF Passe ton hack d'abord"],
  },
];

export function getCompetencesByBloc(bloc: CompetenceBloc): Competence[] {
  return competences.filter((c) => c.bloc === bloc);
}

export function getRelevantBlocs(): CompetenceBloc[] {
  const option = siteConfig.option;
  if (option === "SLAM") return [1, 2, 3];
  if (option === "SISR") return [1, 3];
  return [1, 2, 3];
}

/** Blocs affichés en complément (notions transverses) */
export function getSecondaryBlocs(): CompetenceBloc[] {
  const primary = getRelevantBlocs();
  const all: CompetenceBloc[] = [1, 2, 3];
  return all.filter((b) => !primary.includes(b));
}
