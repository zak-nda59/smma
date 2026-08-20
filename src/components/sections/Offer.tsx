import { Check } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const included = [
  "Analyse de votre activité et de votre marché local",
  "Création des campagnes publicitaires Meta Ads",
  "Création des visuels et messages publicitaires",
  "Mise en place du parcours de génération de leads",
  "Gestion et optimisation continue des campagnes",
  "Suivi et organisation des demandes reçues",
];

export function Offer() {
  return (
    <SectionWrapper className="bg-white">
      <AnimatedSection>
        <SectionHeading title="Un système d'acquisition pensé pour votre entreprise." />
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <div className="max-w-2xl mx-auto">
          <div className="relative p-8 md:p-12 rounded-3xl border border-border bg-background shadow-card overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
                Mise en place & gestion
              </p>
              <p className="text-lg text-muted leading-relaxed mb-8">
                Un accompagnement complet pour mettre en place et gérer vos
                campagnes d&apos;acquisition.
              </p>

              <ul className="space-y-3 mb-10">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      size={18}
                      className="text-accent flex-shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <span className="text-foreground/90 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 text-center">
                <Button href="#contact" size="lg" className="w-full sm:w-auto">
                  Obtenir un diagnostic gratuit
                </Button>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </SectionWrapper>
  );
}
