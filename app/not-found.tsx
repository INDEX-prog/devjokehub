import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center">
        <div className="font-display text-8xl font-bold text-accent mb-4">404</div>
        <h1 className="font-display text-2xl font-bold text-foreground mb-4">
          Page introuvable
        </h1>
        <p className="font-mono text-muted mb-8 max-w-md">
          Cette page a disparu comme un bug en production. Mystérieux, non ?
        </p>
        <Link
          href="/"
          className="btn-brutal inline-block bg-accent text-background font-display font-bold px-6 py-3 border-3 border-foreground"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}
