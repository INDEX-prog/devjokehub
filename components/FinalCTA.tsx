import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="py-20 md:py-28 bg-accent border-y-3 border-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-6">
          Votre prochain standup sera mémorable
        </h2>
        <p className="font-mono text-background/80 text-lg mb-8 max-w-xl mx-auto">
          Rejoignez les leads tech qui ont transformé leurs meetings en moments de rire.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#pricing"
            className="btn-brutal bg-background text-foreground font-display font-bold text-lg px-8 py-4 border-3 border-foreground"
          >
            Commencer maintenant →
          </Link>
        </div>
        <p className="font-mono text-background/60 text-sm mt-6">
          €9/mois • Sans engagement • Accès instantané
        </p>
      </div>
    </section>
  );
}
