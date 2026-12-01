import {
  BarChart3,
  ImageIcon,
  Megaphone,
  Target,
  Users,
} from "lucide-react";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const services = [
  {
    icon: Megaphone,
    title: "Meta Ads",
    description:
      "Création et gestion de campagnes publicitaires Facebook & Instagram orientées résultats.",
  },
  {
    icon: ImageIcon,
    title: "Création publicitaire",
    description:
      "Visuels, textes et messages adaptés à votre offre, votre marché et vos clients cibles.",
  },
  {
    icon: Target,
    title: "Génération de leads",
    description:
      "Un parcours clair pour que les personnes intéressées vous contactent facilement.",
  },
  {
    icon: BarChart3,
    title: "Optimisation",
    description:
      "Analyse des performances et amélioration continue des campagnes.",
  },
  {
    icon: Users,
    title: "Suivi des prospects",
    description:
      "Organisation et suivi des demandes générées pour que rien ne se perde.",
  },
];

export function Services() {
  return (
    <SectionWrapper id="prestations">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Services"
          title="Tout ce qu'il faut pour générer de nouveaux prospects."
        />
      </AnimatedSection>

      <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {services.map((service) => (
          <StaggerItem key={service.title}>
            <div className="group h-full p-6 md:p-8 rounded-2xl border border-border bg-card hover:border-accent/25 hover:shadow-card transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-accent/8 flex items-center justify-center mb-5 group-hover:bg-accent/15 transition-colors duration-300">
                <service.icon
                  size={22}
                  className="text-accent"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 uppercase tracking-wide">
                {service.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
