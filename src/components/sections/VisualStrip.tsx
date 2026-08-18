import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const images = [
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
    alt: "Intérieur moderne avec menuiserie sur mesure",
  },
  {
    src: "https://images.unsplash.com/photo-1605276374101-dee77616d508?w=600&q=80",
    alt: "Fenêtres aluminium sur maison contemporaine",
  },
  {
    src: "https://images.unsplash.com/photo-1600047509807-ba8f84d2f945?w=600&q=80",
    alt: "Baie vitrée et menuiserie premium",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80",
    alt: "Porte d'entrée et rénovation menuiserie",
  },
];

export function VisualStrip() {
  return (
    <section className="section-padding py-12 md:py-16 overflow-hidden">
      <AnimatedSection>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {images.map((image) => (
              <div
                key={image.src}
                className="relative aspect-[4/3] rounded-xl overflow-hidden group"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/0 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
