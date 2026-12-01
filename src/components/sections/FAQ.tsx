"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const faqs = [
  {
    question: "Avec quels types d'entreprises travaillez-vous ?",
    answer:
      "Nous accompagnons tout type d'entreprise : commerces, artisans, services, e-commerce, B2B, santé, immobilier, restauration… L'essentiel est d'avoir une offre claire et la volonté de générer plus de demandes.",
  },
  {
    question: "Quel budget publicitaire faut-il prévoir ?",
    answer:
      "Le budget publicitaire dépend de votre marché, de vos objectifs et de la concurrence. Nous le définissons ensemble lors du diagnostic. En général, nos clients investissent entre 500 € et 2 000 € par mois en publicité Meta Ads, en plus de nos honoraires de gestion.",
  },
  {
    question: "Est-ce que vous créez les publicités ?",
    answer:
      "Oui. Nous créons l'ensemble des éléments publicitaires : visuels, textes, messages et parcours de contact. Tout est adapté à votre activité et à votre image.",
  },
  {
    question: "Est-ce que les prospects sont envoyés directement à mon entreprise ?",
    answer:
      "Oui. Les demandes générées par les campagnes vous parviennent directement. Vous restez en contact avec vos prospects, sans intermédiaire.",
  },
  {
    question: "Combien de temps faut-il pour lancer une campagne ?",
    answer:
      "En général, comptez 1 à 2 semaines entre le diagnostic initial et le lancement des premières campagnes. Ce délai permet d'analyser votre activité et de créer des publicités adaptées.",
  },
  {
    question: "Est-ce que vous garantissez un nombre de clients ?",
    answer:
      "Non. Nous ne promettons pas artificiellement un nombre de clients. Nous mettons en place, suivons et optimisons le système d'acquisition. Les résultats dépendent de nombreux facteurs : votre marché, votre offre, votre réactivité commerciale et le budget publicitaire investi.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionWrapper id="faq" className="bg-white">
      <AnimatedSection>
        <SectionHeading eyebrow="FAQ" title="Questions fréquentes" />
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="max-w-3xl mx-auto divide-y divide-border">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="py-5">
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between gap-4 text-left group"
                aria-expanded={openIndex === index}
              >
                <span className="text-base md:text-lg font-medium text-foreground group-hover:text-accent transition-colors duration-200">
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  className={`flex-shrink-0 text-muted transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96 mt-4" : "max-h-0"
                }`}
              >
                <p className="text-muted leading-relaxed pr-8">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
