"use client";

import { useState } from "react";

interface Joke {
  id: number;
  category: string;
  setup: string;
  punchline: string;
}

const jokes: Joke[] = [
  {
    id: 1,
    category: "Git",
    setup: "Pourquoi les développeurs préfèrent le mode sombre ?",
    punchline: "Parce que la lumière attire les bugs.",
  },
  {
    id: 2,
    category: "Frontend",
    setup: "Combien de développeurs frontend faut-il pour changer une ampoule ?",
    punchline: "Aucun, c'est un problème backend.",
  },
  {
    id: 3,
    category: "Backend",
    setup: "Un développeur backend entre dans un bar...",
    punchline: "Il commande 1 bière. Puis 0 bières. Puis 99999 bières. Puis -1 bières. Puis une 🍺.",
  },
  {
    id: 4,
    category: "DevOps",
    setup: "Quelle est la différence entre un DevOps et un magicien ?",
    punchline: "Le magicien dit ce qu'il fait.",
  },
  {
    id: 5,
    category: "Classic",
    setup: "Il y a 10 types de personnes dans ce monde...",
    punchline: "Ceux qui comprennent le binaire et ceux qui ne le comprennent pas.",
  },
  {
    id: 6,
    category: "SQL",
    setup: "Un développeur SQL entre dans un bar et voit deux tables...",
    punchline: "Il demande : « Je peux vous joindre ? »",
  },
  {
    id: 7,
    category: "JavaScript",
    setup: "Pourquoi JavaScript est-il allé chez le psy ?",
    punchline: "Parce qu'il n'arrivait pas à gérer ses callbacks.",
  },
  {
    id: 8,
    category: "Startup",
    setup: "Combien de temps faut-il à une startup pour pivoter ?",
    punchline: "Le temps de finir la réunion standup.",
  },
  {
    id: 9,
    category: "Debug",
    setup: "Quel est le sport préféré des développeurs ?",
    punchline: "Le debugging. On court après quelque chose qu'on ne voit pas.",
  },
  {
    id: 10,
    category: "Meeting",
    setup: "« Cette réunion aurait pu être un email. »",
    punchline: "— Tout le monde, tout le temps.",
  },
];

export default function JokesSample() {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const copyJoke = async (joke: Joke): Promise<void> => {
    const text = `${joke.setup}\n${joke.punchline}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(joke.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <section id="jokes" className="py-20 md:py-28 bg-navy-light border-y-3 border-accent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            10 blagues pour tester
          </h2>
          <p className="font-mono text-muted max-w-lg mx-auto">
            Cliquez pour copier. L&apos;abonnement débloque 500+ blagues supplémentaires.
          </p>
        </div>

        {/* Jokes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jokes.map((joke) => (
            <div
              key={joke.id}
              className="joke-card bg-background border-3 border-foreground p-5 relative group"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="font-mono text-xs text-accent bg-navy-light px-2 py-1 border border-accent">
                  {joke.category}
                </span>
                <span className="font-mono text-xs text-muted">
                  #{String(joke.id).padStart(3, "0")}
                </span>
              </div>
              <p className="font-mono text-foreground mb-2">
                {joke.setup}
              </p>
              <p className="font-mono text-accent font-semibold">
                {joke.punchline}
              </p>
              <button
                type="button"
                onClick={() => copyJoke(joke)}
                className="mt-4 w-full py-2 font-mono text-sm border-3 border-foreground text-foreground hover:bg-accent hover:text-background transition-colors flex items-center justify-center gap-2"
              >
                {copiedId === joke.id ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    Copié !
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                      <rect x="9" y="9" width="13" height="13" />
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                    </svg>
                    Copier la blague
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#pricing"
            className="btn-brutal inline-block bg-accent text-background font-display font-bold text-lg px-8 py-4 border-3 border-foreground"
          >
            Débloquer toutes les blagues →
          </a>
        </div>
      </div>
    </section>
  );
}
