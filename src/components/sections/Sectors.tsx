import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const sectors = [
  "Commerces locaux",
  "Artisans & services",
  "Santé & bien-être",
  "Immobilier",
  "Restauration",
  "E-commerce",
  "B2B & cabinets",
  "Formation",
  "Beauté & esthétique",
  "Automobile",
  "Construction",
  "Et bien d'autres",
];

export function Sectors() {
  return (
    <SectionWrapper className="bg-white">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Pour qui"
          title="Nous accompagnons tout type d'entreprise."
          subtitle="Peu importe votre secteur : si vous avez une offre claire et que vous voulez plus de demandes, nous construisons le système d'acquisition adapté."
        />
      </AnimatedSection>

      <StaggerContainer className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
        {sectors.map((sector) => (
          <StaggerItem key={sector}>
            <span className="inline-flex px-4 py-2.5 rounded-full border border-border bg-background text-sm font-medium text-foreground hover:border-accent/30 hover:text-accent transition-colors duration-200">
              {sector}
            </span>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
