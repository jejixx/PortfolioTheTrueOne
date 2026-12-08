import { Download, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  bioLong,
  education,
  interests,
  languages,
  professionalExperiences,
  softSkills,
} from "@/data/about";
import { siteConfig } from "@/config/site";
import { FadeIn } from "@/components/motion/FadeIn";
import { Timeline } from "@/components/features/Timeline";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "À propos",
  description: `Découvrez le parcours, la veille technologique et le CV de ${siteConfig.name}.`,
  path: "/a-propos",
});

export default function AboutPage() {
  return (
    <>
      <Section
        title="À propos de moi"
        subtitle={`${siteConfig.title} — option ${siteConfig.option} · ${siteConfig.location}`}
      >
        <FadeIn>
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
            {bioLong.split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </FadeIn>
      </Section>

      <Section title="Parcours scolaire" className="bg-muted-bg/50">
        <Timeline items={education} />
      </Section>

      <Section title="Expériences professionnelles">
        <ul className="grid gap-6 md:grid-cols-2" role="list">
          {professionalExperiences.map((exp) => (
            <li key={exp.title}>
              <Card as="article">
                <p className="text-sm font-medium text-accent">{exp.period}</p>
                <h3 className="mt-1 text-lg font-semibold text-foreground">
                  {exp.title}
                </h3>
                <p className="text-sm font-medium text-muted">
                  {exp.company} — {exp.location}
                </p>
                <p className="mt-3 text-sm text-muted">{exp.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Soft skills" className="bg-muted-bg/50">
        <ul className="flex flex-wrap gap-2" role="list">
          {softSkills.map((skill) => (
            <li key={skill}>
              <Badge variant="accent">{skill}</Badge>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Langues">
        <ul className="flex flex-wrap gap-3" role="list">
          {languages.map((lang) => (
            <li key={lang.name}>
              <Badge>
                {lang.name} — {lang.level}
              </Badge>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Centres d'intérêt" className="bg-muted-bg/50">
        <ul className="flex flex-wrap gap-2" role="list">
          {interests.map((interest) => (
            <li key={interest}>
              <Badge>{interest}</Badge>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Veille technologique"
        subtitle="Comment je reste informé — essentiel pour le BTS SIO."
      >
        <FadeIn>
          <div className="mb-8 max-w-3xl space-y-4 text-base leading-relaxed text-muted">
            <p>
              Pour rester à jour dans l&apos;écosystème informatique, j&apos;effectue
              une veille structurée autour du{" "}
              <strong>développement applicatif moderne (.NET / Web)</strong> et
              de la <strong>cybersécurité des applications</strong>.
            </p>
            <p>
              <strong>Sources &amp; méthode :</strong> Je combine des fiches de
              synthèse thématiques (Microsoft Learn, OWASP, MDN Web Docs,
              CERT-FR / ANSSI) avec un flux quotidien issu de{" "}
              <strong>Hacker News</strong> intégré directement sur mon
              portfolio.
            </p>
            <p>
              <strong>Évolution :</strong> Après avoir débuté avec{" "}
              <strong>Feedly</strong> pour agréger plusieurs flux RSS,
              j&apos;ai centralisé ma veille directement sur ce site afin de
              relier chaque thématique à mes projets et stages BTS SIO.
            </p>
          </div>
        </FadeIn>

        <div className="mt-8 rounded-[var(--radius)] border border-card-border bg-card p-6">
          <h3 className="mb-4 font-semibold text-foreground">
            Accéder à ma veille
          </h3>
          <p className="mb-4 text-sm text-muted">
            Retrouvez mes synthèses thématiques BTS SIO et le flux en direct
            Hacker News :
          </p>
          <Link
            href="/veille"
            className="inline-flex items-center gap-2 font-medium text-accent hover:text-accent-hover"
          >
            Consulter la page Veille
            <ExternalLink className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </Section>

      <Section title="Curriculum Vitae" className="bg-muted-bg/50">
        <Card>
          <p className="text-muted">
            Téléchargez mon CV au format PDF pour une présentation complète de
            mon parcours, mes compétences et mes expériences.
          </p>
          <Button href={siteConfig.cvPath} className="mt-6" download>
            <Download className="h-5 w-5" aria-hidden />
            Télécharger le CV (PDF)
          </Button>
        </Card>
      </Section>
    </>
  );
}
