import { Check, Info } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const included = [
  "Analyse de votre activité et de votre marché",
  "Création des campagnes publicitaires Meta Ads",
  "Création des visuels et messages publicitaires",
  "Mise en place du parcours de génération de leads",
  "Gestion et optimisation continue des campagnes",
  "Suivi et organisation des demandes reçues",
];

export function Offer() {
  return (
    <SectionWrapper>
      <AnimatedSection>
        <SectionHeading
          eyebrow="Offre"
          title="Un système d'acquisition pensé pour votre entreprise."
        />
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <div className="max-w-2xl mx-auto">
          <div className="relative p-8 md:p-12 rounded-3xl border border-border bg-white shadow-card overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
                Mise en place & gestion
              </p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl md:text-6xl font-semibold text-foreground tracking-tight">
                  1 500 €
                </span>
                <span className="text-muted">/ mois</span>
              </div>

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

              <div className="space-y-4 p-5 rounded-xl bg-foreground/[0.03] border border-border">
                <div className="flex items-start gap-3">
                  <Info size={18} className="text-muted flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Budget publicitaire
                    </p>
                    <p className="text-sm text-muted mt-1">
                      Défini directement avec votre entreprise. Le budget Meta
                      Ads est séparé de nos honoraires.
                    </p>
                  </div>
                </div>
                <div className="h-px bg-border" />
                <div className="flex items-start gap-3">
                  <Info size={18} className="text-muted flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Commission sur les ventes
                    </p>
                    <p className="text-sm text-muted mt-1">
                      10 % sur les ventes générées grâce aux prospects issus de
                      nos campagnes.
                    </p>
                  </div>
                </div>
              </div>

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
