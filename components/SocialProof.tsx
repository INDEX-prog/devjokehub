export default function SocialProof() {
  const stats = [
    { value: "500+", label: "Blagues dans la collection" },
    { value: "~30s", label: "Pour copier une blague" },
    { value: "100%", label: "Testées sur de vrais devs" },
  ];

  return (
    <section className="py-16 border-y-3 border-accent bg-navy-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center md:text-left"
            >
              <div className="font-display text-4xl sm:text-5xl font-bold text-accent mb-2">
                {stat.value}
              </div>
              <div className="font-mono text-muted text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
