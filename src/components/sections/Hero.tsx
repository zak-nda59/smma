"use client";

import { motion } from "framer-motion";
import { ArrowDown, CheckCircle2, FileText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const floatingCards = [
  {
    icon: FileText,
    text: "+ 12 demandes de devis",
    className: "top-[18%] -left-4 md:left-0 animate-float",
    delay: 0,
  },
  {
    icon: CheckCircle2,
    text: "Prospect qualifié",
    className: "top-[45%] -right-2 md:right-4 animate-float-delayed",
    delay: 0.2,
  },
  {
    icon: Sparkles,
    text: "Nouvelle demande",
    className: "bottom-[20%] left-[10%] md:left-[15%] animate-float-slow",
    delay: 0.4,
  },
];

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center section-padding pt-28 md:pt-32 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/3 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
      </div>

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimatedSection className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/8 border border-accent/15 text-accent text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Spécialiste acquisition menuiserie
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.5rem] font-semibold tracking-tight leading-[1.08] text-foreground text-balance">
              Plus de demandes de devis.
              <br />
              Plus de chantiers.
              <br />
              <span className="text-accent">
                Une acquisition pensée pour les menuisiers.
              </span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed max-w-xl">
              Nous créons et gérons des campagnes publicitaires ciblées pour
              aider les entreprises de menuiserie à générer régulièrement de
              nouveaux prospects qualifiés.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button href="#contact" size="lg">
                Obtenir un diagnostic gratuit
              </Button>
              <Button href="#methode" variant="outline" size="lg">
                Découvrir notre méthode
                <ArrowDown size={18} className="ml-1" />
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="relative">
            <div className="relative aspect-[4/5] md:aspect-[5/6] lg:aspect-[4/5] rounded-2xl border border-border bg-white p-8 md:p-10 shadow-float flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-3">
                  Acquisition locale
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
                  Des campagnes qui travaillent pour votre entreprise.
                </h2>
              </div>
              <div className="relative space-y-3">
                {[
                  "Prospects ciblés",
                  "Demandes de devis organisées",
                  "Optimisation continue",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border">
                    <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                    <span className="text-sm font-medium text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {floatingCards.map((card, index) => (
              <motion.div
                key={card.text}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + card.delay, duration: 0.5 }}
                className={`absolute ${card.className} glass rounded-xl px-4 py-3 shadow-float hidden sm:flex items-center gap-2.5`}
              >
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <card.icon size={16} className="text-accent" />
                </div>
                <span className="text-sm font-medium text-foreground whitespace-nowrap">
                  {card.text}
                </span>
              </motion.div>
            ))}

            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 glass rounded-2xl p-5 shadow-float hidden md:block">
              <p className="text-3xl font-semibold text-accent">100%</p>
              <p className="text-sm text-muted mt-1">Menuiserie uniquement</p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
