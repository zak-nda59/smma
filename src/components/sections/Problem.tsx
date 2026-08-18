import {
  CalendarX,
  MessageSquareOff,
  TrendingDown,
  Users,
} from "lucide-react";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const problems = [
  {
    icon: CalendarX,
    title: "Des périodes creuses",
    description:
      "Des semaines sans nouvelles demandes, malgré un carnet de commandes qui se vide.",
  },
  {
    icon: Users,
    title: "Des prospects peu qualifiés",
    description:
      "Des contacts qui ne correspondent pas à vos prestations ou à votre zone d'intervention.",
  },
  {
    icon: MessageSquareOff,
    title: "Une dépendance au bouche-à-oreille",
    description:
      "Votre activité repose sur les recommandations, sans flux régulier de nouveaux clients.",
  },
  {
    icon: TrendingDown,
    title: "Des devis sans suite",
    description:
      "Vous investissez du temps sur des devis qui ne se transforment pas en chantiers.",
  },
];

export function Problem() {
  return (
    <SectionWrapper className="bg-white">
      <AnimatedSection>
        <SectionHeading
          title="Le problème n'est pas votre savoir-faire."
          subtitle="Vous savez réaliser vos chantiers. Le vrai problème est souvent de générer régulièrement de nouvelles demandes de devis sans dépendre uniquement du bouche-à-oreille."
        />
      </AnimatedSection>

      <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {problems.map((problem) => (
          <StaggerItem key={problem.title}>
            <div className="group h-full p-6 md:p-8 rounded-2xl border border-border bg-background hover:border-accent/20 hover:shadow-soft transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors duration-300">
                <problem.icon
                  size={22}
                  className="text-foreground group-hover:text-accent transition-colors duration-300"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {problem.description}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
