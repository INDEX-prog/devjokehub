"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: "Comment j'accède aux blagues après paiement ?",
    answer: "Immédiatement après le paiement, vous recevez un lien vers une page web privée avec toutes les blagues. Pas de compte à créer, pas d'app à télécharger.",
  },
  {
    question: "Puis-je annuler à tout moment ?",
    answer: "Oui, en un clic depuis votre email de confirmation Stripe. Pas de questions, pas de process compliqué.",
  },
  {
    question: "Les blagues sont-elles appropriées pour le bureau ?",
    answer: "Absolument. Toutes les blagues sont testées et validées pour un contexte professionnel. Pas de contenu inapproprié.",
  },
  {
    question: "À quelle fréquence ajoutez-vous des blagues ?",
    answer: "Nouvelles blagues chaque semaine. Notre collection grossit constamment avec du contenu frais.",
  },
  {
    question: "Puis-je suggérer des blagues ?",
    answer: "Bien sûr ! Envoyez-nous vos meilleures blagues par email. Les meilleures seront ajoutées à la collection.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number): void => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 md:py-28 border-t-3 border-accent">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Questions fréquentes
          </h2>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="border-3 border-foreground bg-navy-light"
            >
              <button
                type="button"
                onClick={() => toggleItem(index)}
                className="w-full flex items-center justify-between p-5 text-left"
                aria-expanded={openIndex === index}
              >
                <span className="font-display font-bold text-foreground pr-4">
                  {item.question}
                </span>
                <span className="flex-shrink-0 text-accent text-2xl font-mono">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 border-t-3 border-muted/20">
                  <p className="font-mono text-muted pt-4">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
