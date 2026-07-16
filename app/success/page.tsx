import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-xl text-center">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Bienvenue dans le club !
        </h1>
        <p className="font-mono text-muted mb-8">
          Votre paiement a été confirmé. Vous avez maintenant accès à toutes les blagues dev.
        </p>
        
        <div className="bg-navy-light border-3 border-accent p-6 mb-8">
          <h2 className="font-display text-xl font-bold text-accent mb-4">
            Accès à vos blagues
          </h2>
          <p className="font-mono text-foreground text-sm mb-4">
            Vous allez recevoir un email avec votre lien d&apos;accès personnel dans les prochaines minutes.
          </p>
          <p className="font-mono text-muted text-xs">
            Vérifiez vos spams si vous ne le voyez pas.
          </p>
        </div>

        <div className="bg-navy-light border-3 border-foreground p-6 mb-8">
          <div className="font-mono text-xs text-muted mb-3">BLAGUE DE BIENVENUE</div>
          <p className="font-mono text-foreground mb-2">
            Pourquoi les programmeurs confondent Halloween et Noël ?
          </p>
          <p className="font-mono text-accent font-semibold">
            Parce que Oct 31 = Dec 25. 🎃🎄
          </p>
        </div>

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
