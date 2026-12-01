"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, CheckCircle2, TrendingUp, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const floatingCards = [
  {
    icon: TrendingUp,
    text: "+ 18 nouveaux leads",
    className: "top-[16%] -left-3 md:left-0 animate-float",
    delay: 0,
  },
  {
    icon: CheckCircle2,
    text: "Prospect qualifié",
    className: "top-[44%] -right-2 md:right-4 animate-float-delayed",
    delay: 0.2,
  },
  {
    icon: Zap,
    text: "Campagne active",
    className: "bottom-[18%] left-[8%] md:left-[12%] animate-float-slow",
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
        <div className="absolute top-0 right-0 w-[640px] h-[640px] bg-accent/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-accent/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
      </div>

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimatedSection className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/8 border border-accent/15 text-accent text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Agence d&apos;acquisition digitale
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.6rem] font-semibold tracking-tight leading-[1.06] text-foreground text-balance">
              Plus de demandes.
              <br />
              Plus de clients.
              <br />
              <span className="text-accent">Une croissance pensée pour votre entreprise.</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed max-w-xl">
              Upward crée et gère des campagnes publicitaires pour aider les
              entreprises à générer régulièrement de nouveaux prospects
              qualifiés — sans dépendre uniquement du bouche-à-oreille.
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
            <div className="relative aspect-[4/5] md:aspect-[5/6] lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-float">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80"
                alt="Bâtiment d'entreprise moderne — croissance et acquisition"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/10 to-transparent" />
            </div>

            {floatingCards.map((card) => (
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
              <p className="text-3xl font-semibold text-accent">Meta Ads</p>
              <p className="text-sm text-muted mt-1">Acquisition, pas juste des likes</p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
