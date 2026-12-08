import type { Metadata } from "next";
import { sanitizeRedirectPath } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Connexion",
  description: "Accès réservé à l'espace d'administration.",
  robots: { index: false, follow: false },
};

interface LoginPageProps {
  searchParams: Promise<{ from?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { from } = await searchParams;
  const redirectTo = sanitizeRedirectPath(from, "/admin/connexions");

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-16">
      <section className="w-full max-w-md rounded-xl border border-card-border bg-card p-6 shadow-lg sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">
          Administration
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
          Connexion
        </h1>
        <p className="mt-3 text-sm text-muted">
          Connectez-vous pour accéder à l&apos;espace d&apos;administration.
        </p>
        <LoginForm redirectTo={redirectTo} />
      </section>
    </div>
  );
}
