import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";

const methodSteps = [
  {
    number: "01",
    title: "Analyse",
    description:
      "Nous analysons votre entreprise, votre offre, votre marché et les clients que vous voulez vraiment attirer.",
  },
  {
    number: "02",
    title: "Création",
    description:
      "Nous créons des publicités adaptées à votre activité, votre positionnement et votre zone géographique.",
  },
  {
    number: "03",
    title: "Acquisition",
    description:
      "Les campagnes sont diffusées auprès de personnes susceptibles d'avoir un besoin réel pour votre offre.",
  },
  {
    number: "04",
    title: "Optimisation",
    description:
      "Nous suivons les performances et optimisons en continu pour améliorer le volume et la qualité des prospects.",
  },
];

export function Method() {
  return (
    <SectionWrapper id="methode" className="bg-white">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Notre méthode"
          title="Une méthode simple. Un objectif : générer des opportunités."
        />
      </AnimatedSection>

      <StaggerContainer className="relative max-w-3xl mx-auto">
        <div className="absolute left-[27px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-border hidden sm:block" />

        {methodSteps.map((step, index) => (
          <StaggerItem key={step.number}>
            <div
              className={`relative flex flex-col sm:flex-row gap-6 md:gap-12 mb-12 last:mb-0 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="hidden md:block flex-1" />

              <div className="relative z-10 flex-shrink-0 w-14 h-14 rounded-2xl bg-accent text-white flex items-center justify-center font-semibold text-lg shadow-soft mx-0 sm:mx-auto md:mx-0">
                {step.number}
              </div>

              <div className="flex-1 pb-2">
                <div className="p-6 md:p-8 rounded-2xl border border-border bg-background hover:border-accent/20 hover:shadow-soft transition-all duration-300">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
