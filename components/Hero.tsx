import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen pt-16 flex items-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-0">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left: Text */}
          <div className="order-2 md:order-1">
            <div className="inline-block bg-accent text-background font-mono text-xs font-semibold px-3 py-1 mb-6 border-3 border-foreground">
              POUR LES LEADS TECH FRANCOPHONES
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Cassez la glace en{" "}
              <span className="text-accent">standup</span>
            </h1>
            <p className="font-mono text-muted text-lg mb-8 max-w-lg">
              Des blagues dev fraîches chaque semaine. Copiez, collez, faites rire votre équipe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#pricing"
                className="btn-brutal bg-accent text-background font-display font-bold text-lg px-8 py-4 border-3 border-foreground text-center"
              >
                Commencer à €9/mois
              </Link>
              <Link
                href="#jokes"
                className="btn-brutal bg-transparent text-foreground font-display font-bold text-lg px-8 py-4 border-3 border-foreground text-center hover:bg-navy-light"
              >
                Voir les exemples
              </Link>
            </div>
            <p className="font-mono text-muted text-sm mt-6">
              ✓ Accès immédiat &nbsp; ✓ Sans engagement &nbsp; ✓ Annulation facile
            </p>
          </div>

          {/* Right: Visual */}
          <div className="order-1 md:order-2 relative">
            <div className="relative border-3 border-foreground bg-navy-light p-6">
              <div className="absolute -top-3 -left-3 bg-accent text-background font-mono text-xs font-bold px-2 py-1 border-3 border-foreground">
                BLAGUE DU JOUR
              </div>
              <div className="font-mono text-foreground text-lg leading-relaxed pt-4">
                <p className="mb-4">
                  — Pourquoi les développeurs détestent la nature ?
                </p>
                <p className="text-accent font-semibold">
                  — Trop de bugs. 🐛
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t-3 border-muted/30 pt-4">
                <span className="font-mono text-xs text-muted">
                  #042 — Classic
                </span>
                <button
                  type="button"
                  className="font-mono text-xs text-accent hover:underline"
                >
                  Copier →
                </button>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-3 border-accent -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
