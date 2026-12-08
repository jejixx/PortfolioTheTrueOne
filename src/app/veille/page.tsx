import { BookOpen, ExternalLink, ShieldCheck, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { veilleSyntheses, veilleTheme } from "@/data/veille";
import { createPageMetadata } from "@/lib/seo";

export const revalidate = 1800;

export const metadata = createPageMetadata({
  title: "Veille Technologique",
  description:
    "Veille technologique BTS SIO SLAM : synthèses thématiques (.NET, web, cybersécurité) et flux d'actualités Hacker News.",
  path: "/veille",
});

interface HNItem {
  id: number;
  type: string;
  title?: string;
  url?: string;
  score: number;
  by: string;
  time: number;
  descendants?: number;
}

interface Article {
  id: number;
  title: string;
  url: string;
  score: number;
  author: string;
  timestamp: number;
  comments?: number;
}

async function getHackerNewsArticles(): Promise<Article[]> {
  try {
    const topStoriesRes = await fetch(
      "https://hacker-news.firebaseio.com/v0/topstories.json",
      {
        next: { revalidate: 1800 },
        signal: AbortSignal.timeout(4000),
      },
    );

    if (!topStoriesRes.ok) {
      return [];
    }

    const topIds = ((await topStoriesRes.json()) as number[]).slice(0, 15);

    const results = await Promise.allSettled(
      topIds.map(async (id) => {
        const res = await fetch(
          `https://hacker-news.firebaseio.com/v0/item/${id}.json`,
          {
            next: { revalidate: 1800 },
            signal: AbortSignal.timeout(4000),
          },
        );
        if (!res.ok) return null;
        return (await res.json()) as HNItem | null;
      }),
    );

    const articles: Article[] = [];

    for (const result of results) {
      if (result.status !== "fulfilled" || !result.value) continue;
      const item = result.value;
      if (item.type === "story" && item.url && item.title) {
        articles.push({
          id: item.id,
          title: item.title,
          url: item.url,
          score: item.score ?? 0,
          author: item.by ?? "anonyme",
          timestamp: item.time * 1000,
          comments: item.descendants,
        });
      }
    }

    return articles.sort((a, b) => b.timestamp - a.timestamp).slice(0, 10);
  } catch {
    return [];
  }
}

function formatDate(timestamp: number) {
  return new Date(timestamp).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "Lien externe";
  }
}

export default async function VeillePage() {
  const articles = await getHackerNewsArticles();

  return (
    <article>
      <Container className="py-12 md:py-16">
        <header className="max-w-3xl">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-accent" aria-hidden />
            <Badge variant="accent">Veille Technologique · BTS SIO</Badge>
          </div>
          <h1 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            {veilleTheme.title}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            {veilleTheme.rationale}
          </p>
        </header>

        <section
          aria-labelledby="methodologie-title"
          className="mt-10 rounded-[var(--radius)] border border-card-border bg-card p-6 shadow-[var(--shadow)]"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-accent" aria-hidden />
            <h2
              id="methodologie-title"
              className="text-xl font-semibold text-foreground"
            >
              Méthodologie &amp; sources suivies
            </h2>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {veilleTheme.methodology.map((step) => (
              <div
                key={step.label}
                className="rounded-[var(--radius)] border border-card-border bg-muted-bg/50 p-4"
              >
                <p className="text-sm font-semibold text-foreground">
                  {step.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="syntheses-title" className="mt-14">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-accent" aria-hidden />
            <h2
              id="syntheses-title"
              className="text-2xl font-bold tracking-tight text-foreground"
            >
              Synthèses thématiques
            </h2>
          </div>
          <p className="mt-2 text-muted">
            Fiches de veille sélectionnées et reliées à mes réalisations BTS SIO.
          </p>

          <ul className="mt-6 grid gap-6 md:grid-cols-2" role="list">
            {veilleSyntheses.map((item) => (
              <li key={item.id}>
                <Card as="article" className="flex h-full flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="accent">{item.category}</Badge>
                    <span className="text-xs text-muted">{item.date}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                  <div className="mt-4 rounded-[var(--radius)] bg-accent-muted/40 p-3 text-sm text-foreground">
                    <span className="font-semibold text-accent">
                      À retenir :{" "}
                    </span>
                    <span className="text-muted">{item.takeaway}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 pt-2 text-xs text-muted">
                    <span>Source : {item.source}</span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover"
                    >
                      Consulter
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="hn-title" className="mt-14">
          <h2
            id="hn-title"
            className="text-2xl font-bold tracking-tight text-foreground"
          >
            Flux en direct — Hacker News
          </h2>
          <p className="mt-2 text-muted">
            Actualités techniques du moment sélectionnées par la communauté de{" "}
            <Link
              href="https://news.ycombinator.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-hover"
            >
              Hacker News
            </Link>{" "}
            (mise à jour toutes les 30 minutes).
          </p>

          {articles.length > 0 ? (
            <div className="mt-6 space-y-4">
              {articles.map((article) => (
                <article
                  key={article.id}
                  className="group rounded-[var(--radius)] border border-card-border bg-card p-5 transition-all hover:border-accent hover:shadow-md"
                >
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="inline-block rounded-full bg-accent-muted px-2.5 py-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                      Hacker News
                    </span>
                    <span className="text-xs text-muted">
                      {getDomain(article.url)}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-words hover:underline"
                    >
                      {article.title}
                    </a>
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                      <span>Auteur : {article.author}</span>
                      <span aria-hidden>•</span>
                      <time dateTime={new Date(article.timestamp).toISOString()}>
                        {formatDate(article.timestamp)}
                      </time>
                      {article.comments !== undefined && (
                        <>
                          <span aria-hidden>•</span>
                          <span>{article.comments} commentaires</span>
                        </>
                      )}
                      <span aria-hidden>•</span>
                      <span>{article.score} points</span>
                    </div>

                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                      Lire <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-[var(--radius)] border border-card-border bg-card p-8 text-center">
              <p className="text-muted">
                Le flux Hacker News est momentanément indisponible. Vous pouvez
                consulter les synthèses thématiques ci-dessus ou réessayer plus
                tard.
              </p>
            </div>
          )}
        </section>
      </Container>
    </article>
  );
}
