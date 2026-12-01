"use client";

import { motion } from "framer-motion";
import { Megaphone, UserCheck, FileText, Briefcase } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const steps = [
  { icon: Megaphone, label: "Publicité", sublabel: "Campagnes Meta Ads ciblées" },
  { icon: UserCheck, label: "Prospect intéressé", sublabel: "Une personne avec un besoin réel" },
  { icon: FileText, label: "Demande", sublabel: "Contact direct avec vous" },
  { icon: Briefcase, label: "Client", sublabel: "Nouvelle opportunité commerciale" },
];

export function Solution() {
  return (
    <SectionWrapper>
      <AnimatedSection>
        <SectionHeading
          eyebrow="Le système"
          title="Nous transformons votre offre en machine d'acquisition."
          subtitle="Nous mettons en place un système publicitaire conçu pour attirer des personnes qui ont réellement un projet — et les amener jusqu'à vous."
        />
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <div className="relative max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <div key={step.label} className="relative flex flex-col items-center">
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-border" />
                )}

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="relative z-10 w-full"
                >
                  <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-border bg-card hover:border-accent/30 hover:shadow-soft transition-all duration-300">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
                      <step.icon size={24} className="text-accent" strokeWidth={1.5} />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">
                      Étape {index + 1}
                    </p>
                    <h3 className="text-base font-semibold text-foreground mb-1">
                      {step.label}
                    </h3>
                    <p className="text-xs text-muted">{step.sublabel}</p>
                  </div>
                </motion.div>

                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center py-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-border">
                      <path d="M12 5V19M12 19L6 13M12 19L18 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
