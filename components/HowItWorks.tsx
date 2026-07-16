export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Abonnez-vous",
      description: "Paiement en 60 secondes via Stripe. Accès immédiat.",
    },
    {
      number: "02",
      title: "Recevez vos blagues",
      description: "Accès à la collection complète + nouvelles blagues chaque semaine.",
    },
    {
      number: "03",
      title: "Copiez, collez, riez",
      description: "Une blague parfaite pour votre prochain standup ou retro.",
    },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left: Title */}
          <div className="lg:w-1/3">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Comment ça marche
            </h2>
            <p className="font-mono text-muted max-w-sm">
              Pas de compte à créer. Pas d&apos;app à installer. Juste des blagues prêtes à l&apos;emploi.
            </p>
          </div>

          {/* Right: Steps */}
          <div className="lg:w-2/3 space-y-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex gap-6 items-start group"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-accent text-background font-display text-2xl font-bold flex items-center justify-center border-3 border-foreground group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  {step.number}
                </div>
                <div className="pt-2">
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="font-mono text-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
