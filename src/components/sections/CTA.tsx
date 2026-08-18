import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionHeading";

export function CTA() {
  return (
    <SectionWrapper dark className="relative overflow-hidden">
      <div className="absolute inset-0 -z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/20 rounded-full blur-3xl" />
      </div>

      <AnimatedSection className="relative z-10 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-balance">
          Et si votre prochain chantier venait d&apos;Instagram ou Facebook ?
        </h2>
        <p className="mt-6 text-lg md:text-xl text-white/70 leading-relaxed">
          Échangeons quelques minutes pour voir si notre système peut être
          adapté à votre entreprise.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="#contact" size="lg" className="bg-white text-foreground hover:bg-white/90">
            Réserver un échange
          </Button>
        </div>
        <p className="mt-4 text-sm text-white/50">Sans engagement.</p>
      </AnimatedSection>
    </SectionWrapper>
  );
}
