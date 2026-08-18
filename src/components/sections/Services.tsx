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
      "Création et gestion de campagnes publicitaires Facebook & Instagram.",
  },
  {
    icon: ImageIcon,
    title: "Création publicitaire",
    description:
      "Création des visuels, textes et messages publicitaires adaptés à votre activité.",
  },
  {
    icon: Target,
    title: "Génération de leads",
    description:
      "Nous mettons en place un parcours permettant aux prospects intéressés de vous contacter.",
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
      "Organisation et suivi des demandes générées par les campagnes.",
  },
];

export function Services() {
  return (
    <SectionWrapper id="prestations">
      <AnimatedSection>
        <SectionHeading title="Tout ce qu'il faut pour générer de nouveaux prospects." />
      </AnimatedSection>

      <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {services.map((service, index) => (
          <StaggerItem
            key={service.title}
            className={index === 4 ? "sm:col-span-2 lg:col-span-1" : ""}
          >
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
