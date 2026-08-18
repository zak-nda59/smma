import { MapPin, Target, Wrench } from "lucide-react";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: Wrench,
    title: "Spécialisation",
    description:
      "Nous ne travaillons pas avec 50 secteurs différents. Notre approche est pensée pour les entreprises de menuiserie.",
  },
  {
    icon: MapPin,
    title: "Approche locale",
    description:
      "Les campagnes sont adaptées à votre zone géographique et à votre marché.",
  },
  {
    icon: Target,
    title: "Orienté résultats",
    description:
      "Notre objectif n'est pas de vous faire gagner des likes.",
    highlight:
      "Notre objectif est de générer des opportunités commerciales.",
  },
];

export function WhyUs() {
  return (
    <SectionWrapper id="pourquoi">
      <AnimatedSection>
        <SectionHeading title="Pourquoi travailler avec une agence spécialisée dans la menuiserie ?" />
      </AnimatedSection>

      <StaggerContainer className="grid md:grid-cols-3 gap-6 md:gap-8">
        {reasons.map((reason) => (
          <StaggerItem key={reason.title}>
            <div className="group h-full p-8 rounded-2xl border border-border bg-card hover:border-accent/20 hover:shadow-soft transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent/8 flex items-center justify-center mb-6 group-hover:bg-accent/15 transition-colors duration-300">
                <reason.icon size={22} className="text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {reason.title}
              </h3>
              <p className="text-muted leading-relaxed">
                {reason.description}
                {reason.highlight && (
                  <>
                    {" "}
                    <strong className="text-accent font-semibold">
                      {reason.highlight}
                    </strong>
                  </>
                )}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
