import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block bg-accent text-background font-mono text-xs font-semibold px-3 py-1 mb-6 border-3 border-foreground">
              TARIFS SIMPLES
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Un tarif, tout inclus
            </h1>
            <p className="font-mono text-muted max-w-lg mx-auto">
              Pas de tier caché. Pas de features premium. Tous les abonnés ont le même accès.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-16">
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
                  Accès à 500+ blagues dev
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

          {/* FAQ */}
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">
              Questions sur le paiement
            </h2>
            <div className="space-y-4">
              <div className="border-3 border-foreground bg-navy-light p-5">
                <h3 className="font-display font-bold text-foreground mb-2">
                  Comment ça marche après le paiement ?
                </h3>
                <p className="font-mono text-sm text-muted">
                  Vous recevez immédiatement un email avec votre lien d&apos;accès personnel. Pas de compte à créer.
                </p>
              </div>
              <div className="border-3 border-foreground bg-navy-light p-5">
                <h3 className="font-display font-bold text-foreground mb-2">
                  Quels moyens de paiement acceptez-vous ?
                </h3>
                <p className="font-mono text-sm text-muted">
                  Carte bancaire (Visa, Mastercard, Amex) via Stripe. Paiement 100% sécurisé.
                </p>
              </div>
              <div className="border-3 border-foreground bg-navy-light p-5">
                <h3 className="font-display font-bold text-foreground mb-2">
                  Puis-je me faire rembourser ?
                </h3>
                <p className="font-mono text-sm text-muted">
                  Si vous n&apos;êtes pas satisfait dans les 7 premiers jours, contactez-nous pour un remboursement complet.
                </p>
              </div>
            </div>
          </div>

          {/* Trust signals */}
          <div className="mt-12 text-center">
            <p className="font-mono text-muted text-sm">
              🔒 Paiement sécurisé via Stripe &nbsp;•&nbsp; Annulation en un clic &nbsp;•&nbsp; Accès instantané
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
