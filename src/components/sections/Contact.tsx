"use client";

import { useState } from "react";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading, SectionWrapper } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/constants";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <SectionWrapper id="contact">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Contact"
          title="Parlons de votre entreprise"
          subtitle="Remplissez ce formulaire ou réservez un créneau pour un échange sans engagement."
        />
      </AnimatedSection>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto">
        <AnimatedSection delay={0.1}>
          {submitted ? (
            <div className="p-8 md:p-10 rounded-2xl border border-accent/20 bg-accent/[0.03] text-center">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Send size={24} className="text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Message envoyé
              </h3>
              <p className="text-muted">
                Nous vous recontacterons dans les plus brefs délais.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Nom & prénom
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all"
                    placeholder="Alex Martin"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                    Entreprise
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all"
                    placeholder="Nom de votre entreprise"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all"
                    placeholder="contact@entreprise.fr"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all"
                    placeholder="06 12 34 56 78"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Votre activité
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all resize-none"
                  placeholder="Décrivez brièvement votre activité, votre offre et votre zone géographique."
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white font-medium rounded-xl hover:bg-accent-light shadow-soft hover:shadow-card transition-all duration-300 active:scale-[0.98]"
              >
                Obtenir un diagnostic gratuit
                <Send size={18} />
              </button>
            </form>
          )}
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="space-y-6">
            <div className="p-6 md:p-8 rounded-2xl border border-border bg-card">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Réserver un échange
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-6">
                Préférez un appel direct ? Réservez un créneau de 20 minutes
                pour discuter de votre activité et voir si notre système peut
                vous convenir.
              </p>
              <a
                href={SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-foreground text-white font-medium rounded-xl hover:bg-foreground/90 transition-all duration-300"
              >
                Réserver un échange
              </a>
              <p className="text-xs text-muted mt-3 text-center">Sans engagement</p>
            </div>

            <div className="p-6 md:p-8 rounded-2xl border border-border bg-background space-y-4">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-accent" />
                <a href={`mailto:${SITE.email}`} className="text-sm text-muted hover:text-foreground transition-colors">
                  {SITE.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-accent" />
                <span className="text-sm text-muted">Sur rendez-vous uniquement</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-accent" />
                <span className="text-sm text-muted">France — 100% à distance</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </SectionWrapper>
  );
}
