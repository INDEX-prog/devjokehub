import Link from "next/link";

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Un tarif simple
          </h2>
          <p className="font-mono text-muted">
            Pas de tier « Pro ». Pas de features cachées. Tout inclus.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Monthly */}
          <div className="bg-navy-light border-3 border-foreground p-6 relative">
            <div className="font-mono text-xs text-muted mb-4">MENSUEL</div>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="font-display text-5xl font-bold text-foreground">€9</span>
              <span className="font-mono text-muted">/mois</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="font-mono text-sm text-foreground flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                Accès à 500+ blagues
              </li>
              <li className="font-mono text-sm text-foreground flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                Nouvelles blagues chaque semaine
              </li>
              <li className="font-mono text-sm text-foreground flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                Copier/coller en un clic
              </li>
              <li className="font-mono text-sm text-foreground flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                Sans engagement
              </li>
            </ul>
            <Link
              href="https://buy.stripe.com/test_monthly"
              className="btn-brutal block w-full bg-transparent text-foreground font-display font-bold py-4 border-3 border-foreground text-center hover:bg-foreground hover:text-background"
            >
              Choisir mensuel
            </Link>
          </div>

          {/* Annual */}
          <div className="bg-accent text-background border-3 border-foreground p-6 relative">
            <div className="absolute -top-3 -right-3 bg-background text-accent font-mono text-xs font-bold px-3 py-1 border-3 border-foreground">
              -27%
            </div>
            <div className="font-mono text-xs text-background/70 mb-4">ANNUEL</div>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="font-display text-5xl font-bold text-background">€79</span>
              <span className="font-mono text-background/70">/an</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="font-mono text-sm text-background flex items-start gap-2">
                <span className="text-background mt-0.5">✓</span>
                Tout l&apos;accès mensuel
              </li>
              <li className="font-mono text-sm text-background flex items-start gap-2">
                <span className="text-background mt-0.5">✓</span>
                2 mois offerts
              </li>
              <li className="font-mono text-sm text-background flex items-start gap-2">
                <span className="text-background mt-0.5">✓</span>
                Priorité sur les nouvelles features
              </li>
              <li className="font-mono text-sm text-background flex items-start gap-2">
                <span className="text-background mt-0.5">✓</span>
                Support prioritaire
              </li>
            </ul>
            <Link
              href="https://buy.stripe.com/test_annual"
              className="btn-brutal block w-full bg-background text-foreground font-display font-bold py-4 border-3 border-foreground text-center hover:bg-navy-light"
            >
              Choisir annuel
            </Link>
          </div>
        </div>

        {/* Trust signals */}
        <div className="mt-12 text-center">
          <p className="font-mono text-muted text-sm">
            🔒 Paiement sécurisé via Stripe &nbsp;•&nbsp; Annulation en un clic &nbsp;•&nbsp; Accès instantané
          </p>
        </div>
      </div>
    </section>
  );
}
