import { Download, Mail, FolderKanban } from "lucide-react";
import Link from "next/link";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { StageCard } from "@/components/cards/StageCard";
import { FadeIn } from "@/components/motion/FadeIn";
import { StaggerItem, StaggerList } from "@/components/motion/StaggerList";
import { SkillBars } from "@/components/features/SkillBars";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/config/site";
import { bioLong } from "@/data/about";
import { getFeaturedProjects, projects } from "@/data/projects";
import { stages } from "@/data/stages";
import { skillCategories } from "@/data/skills";
import { createPageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: `${siteConfig.name} — Portfolio BTS SIO`,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const featured = getFeaturedProjects();
  const currentStage = stages.find((stage) => stage.slug === "stage-idconseil");
  const totalSkills = skillCategories.reduce(
    (sum, group) => sum + group.skills.length,
    0,
  );
  const homeStats = [
    { label: "Compétences techniques", value: String(totalSkills) },
    { label: "Projets réalisés", value: String(projects.length) },
    { label: "Stages & immersions", value: String(stages.length) },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      <section className="border-b border-card-border bg-gradient-to-b from-accent-muted/40 to-background py-20 md:py-28">
        <Container>
          <FadeIn onMount>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Portfolio BTS SIO
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              {siteConfig.name}
            </h1>
            <p className="mt-4 text-xl text-muted md:text-2xl">
              {siteConfig.title} — option{" "}
              <span className="font-semibold text-accent">
                {siteConfig.option}
              </span>
            </p>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              {siteConfig.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/projets" size="lg">
                <FolderKanban className="h-5 w-5" aria-hidden />
                Voir mes projets
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                <Mail className="h-5 w-5" aria-hidden />
                Me contacter
              </Button>
              <Button
                href={siteConfig.cvPath}
                variant="secondary"
                size="lg"
                download
              >
                <Download className="h-5 w-5" aria-hidden />
                Télécharger mon CV
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>

      <Section
        id="a-propos-teaser"
        title="À propos"
        subtitle="Un aperçu de mon parcours et de ma motivation."
      >
        <FadeIn>
          <p className="max-w-3xl text-lg leading-relaxed text-muted">
            {bioLong.split("\n\n")[0]}
          </p>
          <Link
            href="/a-propos"
            className="mt-4 inline-block text-sm font-medium text-accent hover:text-accent-hover"
          >
            En savoir plus →
          </Link>
        </FadeIn>
      </Section>

      <Section
        id="stats"
        title="En chiffres"
        className="bg-muted-bg/50"
      >
        <StaggerList className="grid gap-6 sm:grid-cols-3">
          {homeStats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="rounded-[var(--radius)] border border-card-border bg-card p-6 text-center shadow-[var(--shadow)]">
                <p className="text-3xl font-bold text-accent">{stat.value}</p>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>
      </Section>

      <Section
        id="projets"
        title="Projets à la une"
        subtitle="Une sélection de réalisations BTS et personnelles."
      >
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Button href="/projets" variant="outline">
            Voir tous les projets
          </Button>
        </div>
      </Section>

      {currentStage && (
        <Section
          id="stage"
          title="Dernier stage"
          subtitle="5 semaines chez ID Conseils (juin–juillet 2026) : application desktop WPF (.NET 10, Syncfusion) et API REST pour la gestion des abonnements Microsoft 365."
          className="bg-muted-bg/50"
        >
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <FadeIn>
              <StageCard stage={currentStage} />
            </FadeIn>

            <FadeIn>
              <Card className="h-full p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                  Stage BTS SIO · Juin–Juillet 2026
                </p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">
                  Ce qui a été réalisé
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                  <li>
                    Conception de l&apos;interface WPF (.NET 10, Syncfusion)
                    selon la maquette : tableau de bord, clients, abonnements,
                    facturation et rapprochement.
                  </li>
                  <li>
                    Structuration back-end (services, DTO, événements) et
                    remplacement des données mock par une API REST dédiée.
                  </li>
                  <li>
                    Tests des endpoints GET, POST, PUT et DELETE avec Scalar et
                    journalisation console des requêtes.
                  </li>
                  <li>
                    Gestion rigoureuse des erreurs HTTP (BadRequest, ressources
                    supprimées) et appels asynchrones (async/await).
                  </li>
                  <li>
                    Rédaction de 5 fiches récapitulatives hebdomadaires et
                    préparation du bilan de soutenance E5/E6.
                  </li>
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href="/stages/stage-idconseil" variant="secondary" size="sm">
                    Voir le stage
                  </Button>
                  <Button href="/stages/stage-idconseil#acces-aux-rapports" variant="outline" size="sm">
                    Voir les rapports
                  </Button>
                </div>
              </Card>
            </FadeIn>
          </div>
        </Section>
      )}

      <Section
        id="competences"
        title="Compétences"
        subtitle="Aperçu par domaine — détail sur la page Compétences."
      >
        <div className="grid gap-10 lg:grid-cols-2">
          {skillCategories.map((group) => (
            <FadeIn key={group.id}>
              <h3 className="mb-4 text-lg font-semibold text-foreground">
                {group.label}
              </h3>
              <SkillBars skills={group.skills} />
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
