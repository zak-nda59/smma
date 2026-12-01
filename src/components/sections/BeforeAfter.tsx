import { X, Check } from "lucide-react";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const beforeItems = [
  "Attendre les recommandations",
  "Des périodes creuses",
  "Prospection manuelle",
  "Demandes irrégulières",
];

const afterItems = [
  "Acquisition structurée",
  "Flux régulier de prospects",
  "Campagnes automatisées",
  "Plus d'opportunités commerciales",
];

export function BeforeAfter() {
  return (
    <SectionWrapper>
      <AnimatedSection>
        <SectionHeading eyebrow="Avant / Après" title="Passer du hasard à un système." />
      </AnimatedSection>

      <StaggerContainer className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
        <StaggerItem>
          <div className="h-full p-8 md:p-10 rounded-2xl border border-border bg-white">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-foreground/5 text-muted text-sm font-medium mb-8">
              Avant
            </div>
            <ul className="space-y-5">
              {beforeItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-foreground/5 flex items-center justify-center mt-0.5">
                    <X size={14} className="text-muted" />
                  </div>
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="h-full p-8 md:p-10 rounded-2xl border-2 border-accent/20 bg-accent/[0.03] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-8">
              Après
            </div>
            <ul className="space-y-5 relative">
              {afterItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center mt-0.5">
                    <Check size={14} className="text-accent" />
                  </div>
                  <span className="text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </StaggerItem>
      </StaggerContainer>
    </SectionWrapper>
  );
}
