"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center">
        <div className="font-display text-6xl font-bold text-accent mb-4">Oops</div>
        <h1 className="font-display text-2xl font-bold text-foreground mb-4">
          Quelque chose s&apos;est mal passé
        </h1>
        <p className="font-mono text-muted mb-8 max-w-md">
          Comme un merge conflict un vendredi soir. On travaille dessus.
        </p>
        <button
          type="button"
          onClick={reset}
          className="btn-brutal inline-block bg-accent text-background font-display font-bold px-6 py-3 border-3 border-foreground"
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}
