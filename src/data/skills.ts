import type { SkillCategoryGroup } from "@/types";

export const skillCategories: SkillCategoryGroup[] = [
  {
    id: "development",
    label: "Développement",
    skills: [
      { name: "C# / .NET 10", level: 68, category: "development" },
      { name: "WPF / XAML (Syncfusion)", level: 65, category: "development" },
      { name: "HTML / CSS", level: 78, category: "development" },
      { name: "JavaScript", level: 68, category: "development" },
      { name: "TypeScript / Next.js", level: 65, category: "development" },
      { name: "API REST / JSON", level: 65, category: "development" },
      { name: "PHP", level: 62, category: "development" },
      { name: "Java", level: 60, category: "development" },
      { name: "Node.js", level: 58, category: "development" },
      { name: "Python", level: 50, category: "development" },
    ],
  },
  {
    id: "systems",
    label: "Systèmes, Réseaux & Sécurité",
    skills: [
      { name: "Environnement Windows", level: 60, category: "systems" },
      { name: "Ligne de commande (PowerShell / Bash)", level: 52, category: "systems" },
      { name: "Notions réseau (TCP/IP, HTTP)", level: 48, category: "systems" },
      { name: "Sécurité applicative (OWASP, CSP, JWT)", level: 58, category: "systems" },
    ],
  },
  {
    id: "database",
    label: "Bases de données",
    skills: [
      { name: "SQL (MySQL / PostgreSQL)", level: 65, category: "database" },
      { name: "Modélisation relationnelle & DTO", level: 62, category: "database" },
      { name: "Requêtes & optimisation", level: 55, category: "database" },
    ],
  },
  {
    id: "tools",
    label: "Outils",
    skills: [
      { name: "VS Code", level: 82, category: "tools" },
      { name: "Visual Studio", level: 70, category: "tools" },
      { name: "Git / GitHub", level: 75, category: "tools" },
      { name: "Gitea (Git lycée)", level: 68, category: "tools" },
      { name: "Scalar (tests API)", level: 65, category: "tools" },
      { name: "NetBeans", level: 55, category: "tools" },
    ],
  },
];
