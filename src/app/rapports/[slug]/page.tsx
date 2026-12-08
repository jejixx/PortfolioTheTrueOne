import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { createPageMetadata } from "@/lib/seo";

interface ReportDetailPageProps {
  params: Promise<{ slug: string }>;
}

const SLUG_PATTERN = /^[a-zA-Z0-9-]+$/;
const DOCS_DIR = path.resolve(process.cwd(), "docs");

function resolveReportPath(slug: string): string | null {
  if (!SLUG_PATTERN.test(slug)) {
    return null;
  }

  const candidate = path.resolve(DOCS_DIR, `${slug}.md`);
  if (!candidate.startsWith(`${DOCS_DIR}${path.sep}`)) {
    return null;
  }

  if (!fs.existsSync(candidate)) {
    return null;
  }

  return candidate;
}

function extractReportTitle(source: string, fallback: string): string {
  return (
    source
      .split("\n")
      .find((line) => line.startsWith("# "))
      ?.replace(/^#\s*/, "")
      .trim() || fallback
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolvePublicAssetPath(src: string): string | null {
  const normalized = src.trim().replace(/\\/g, "/");

  if (normalized.startsWith("https://")) return normalized;
  if (normalized.startsWith("/")) return normalized;
  if (normalized.startsWith("../public/")) {
    return `/${normalized.replace(/^\.\.\/public\//, "")}`;
  }
  if (normalized.startsWith("public/")) return `/${normalized.replace(/^public\//, "")}`;
  if (normalized.startsWith("./")) return `/${normalized.replace(/^\.\//, "")}`;
  if (normalized.startsWith("../")) return `/${normalized.replace(/^\.\.\//, "")}`;

  return null;
}

function renderInlineMarkdown(value: string): string {
  let html = escapeHtml(value);

  html = html.replace(
    /`([^`]+)`/g,
    '<code class="rounded bg-muted-bg px-1.5 py-0.5 font-mono text-xs text-foreground">$1</code>',
  );
  html = html.replace(
    /\*\*([^*]+)\*\*/g,
    '<strong class="font-semibold text-foreground">$1</strong>',
  );
  html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  html = html.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer" class="font-medium text-accent underline underline-offset-2 hover:text-accent-hover">$1</a>',
  );
  html = html.replace(
    /\[([^\]]+)\]\((\/[^)]+)\)/g,
    '<a href="$2" class="font-medium text-accent underline underline-offset-2 hover:text-accent-hover">$1</a>',
  );

  return html;
}

function markdownToHtml(markdown: string, skipLeadingTitle = true): string {
  const normalized = markdown.replace(/\r\n/g, "\n").trim();
  const blocks = normalized.split(/\n\s*\n/);
  const html: string[] = [];
  let skippedTitle = false;

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("### ")) {
      html.push(
        `<h3 class="mt-6 mb-2 text-lg font-semibold text-foreground">${renderInlineMarkdown(trimmed.replace(/^###\s*/, ""))}</h3>`,
      );
      continue;
    }

    if (trimmed.startsWith("## ")) {
      html.push(
        `<h2 class="mt-8 mb-3 border-b border-card-border pb-2 text-xl font-bold text-foreground">${renderInlineMarkdown(trimmed.replace(/^##\s*/, ""))}</h2>`,
      );
      continue;
    }

    if (trimmed.startsWith("# ")) {
      if (skipLeadingTitle && !skippedTitle) {
        skippedTitle = true;
        continue;
      }
      html.push(
        `<h2 class="mt-8 mb-3 text-2xl font-bold text-foreground">${renderInlineMarkdown(trimmed.replace(/^#\s*/, ""))}</h2>`,
      );
      continue;
    }

    if (trimmed.startsWith("---")) {
      html.push('<hr class="my-6 border-card-border" />');
      continue;
    }

    if (trimmed.startsWith("![")) {
      const match = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (match) {
        const [, alt, src] = match;
        const publicSrc = resolvePublicAssetPath(src);
        if (publicSrc) {
          const safeSrc = escapeHtml(publicSrc);
          const safeAlt = escapeHtml(alt);
          html.push(
            `<figure class="my-6 overflow-hidden rounded-[var(--radius)] border border-card-border bg-card"><img src="${safeSrc}" alt="${safeAlt}" class="w-full rounded-[var(--radius)] bg-white object-contain p-4" loading="lazy" /><figcaption class="px-4 pb-4 pt-2 text-sm text-muted">${renderInlineMarkdown(alt)}</figcaption></figure>`,
          );
        }
        continue;
      }
    }

    if (trimmed.startsWith("|")) {
      const rows = trimmed
        .split("\n")
        .map((r) => r.trim())
        .filter(Boolean);
      const headers = rows[0].split("|").slice(1, -1).map((cell) => cell.trim());
      const body = rows
        .slice(2)
        .map((row) => row.split("|").slice(1, -1).map((cell) => cell.trim()));

      if (headers.length > 0) {
        const headerHtml = headers
          .map(
            (header) =>
              `<th scope="col" class="border-b border-card-border px-4 py-2.5 font-semibold text-foreground">${renderInlineMarkdown(header)}</th>`,
          )
          .join("");
        const bodyHtml = body
          .map(
            (row) =>
              `<tr class="border-b border-card-border last:border-b-0">${row
                .map(
                  (cell) =>
                    `<td class="px-4 py-2.5 align-top text-muted">${renderInlineMarkdown(cell)}</td>`,
                )
                .join("")}</tr>`,
          )
          .join("");

        html.push(
          `<div class="my-6 overflow-x-auto rounded-[var(--radius)] border border-card-border"><table class="w-full border-collapse text-left text-sm"><thead class="bg-muted-bg"><tr>${headerHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`,
        );
        continue;
      }
    }

    if (/^(?:- |\* )/m.test(trimmed)) {
      const items = trimmed
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => /^[-*]\s+/.test(line))
        .map(
          (line) =>
            `<li class="leading-relaxed">${renderInlineMarkdown(line.replace(/^[-*]\s+/, ""))}</li>`,
        )
        .join("");

      html.push(
        `<ul class="my-4 list-disc space-y-2 pl-6 text-muted">${items}</ul>`,
      );
      continue;
    }

    if (/^>\s+/.test(trimmed)) {
      const quote = trimmed
        .split("\n")
        .map((line) => renderInlineMarkdown(line.replace(/^>\s?/, "")))
        .join("<br />");
      html.push(
        `<blockquote class="my-6 border-l-2 border-accent pl-4 italic text-muted">${quote}</blockquote>`,
      );
      continue;
    }

    const paragraph = trimmed
      .split("\n")
      .map((line) => renderInlineMarkdown(line.trim()))
      .join("<br />");
    html.push(`<p class="my-4 leading-relaxed text-muted">${paragraph}</p>`);
  }

  return html.join("");
}

export async function generateStaticParams() {
  const files = fs.existsSync(DOCS_DIR)
    ? fs.readdirSync(DOCS_DIR).filter((file) => file.endsWith(".md"))
    : [];

  return files.map((file) => ({ slug: file.replace(/\.md$/, "") }));
}

export async function generateMetadata({ params }: ReportDetailPageProps) {
  const { slug } = await params;
  const reportPath = resolveReportPath(slug);
  if (!reportPath) return {};

  const source = fs.readFileSync(reportPath, "utf8");
  const title = extractReportTitle(source, slug);

  return createPageMetadata({
    title,
    description: `${title} — Compte rendu hebdomadaire de stage BTS SIO chez ID Conseils.`,
    path: `/rapports/${slug}`,
  });
}

export default async function ReportDetailPage({ params }: ReportDetailPageProps) {
  const { slug } = await params;
  const reportPath = resolveReportPath(slug);

  if (!reportPath) {
    notFound();
  }

  const source = fs.readFileSync(reportPath, "utf8");
  const title = extractReportTitle(source, slug);
  const html = markdownToHtml(source, true);

  return (
    <article className="py-12 md:py-16">
      <Container>
        <Link
          href="/stages/stage-idconseil"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Retour au stage
        </Link>

        <header className="mt-6 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
            Rapport de stage
          </p>
          <h1 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
            {title}
          </h1>
        </header>

        <div className="mt-8 rounded-[var(--radius)] border border-card-border bg-card p-6 md:p-8">
          <div
            className="max-w-none"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>

        <div className="mt-8">
          <Link
            href="/stages/stage-idconseil#acces-aux-rapports"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
          >
            <ExternalLink className="h-4 w-4" aria-hidden />
            Revenir à la liste des rapports
          </Link>
        </div>
      </Container>
    </article>
  );
}
