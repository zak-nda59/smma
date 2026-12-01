import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { SITE } from "@/lib/constants";

export const metadata = {
  title: "Mentions légales",
};

export default function MentionsLegales() {
  return (
    <div className="min-h-screen bg-background">
      <header className="section-padding py-8 border-b border-border">
        <div className="max-w-3xl mx-auto">
          <Link href="/">
            <Logo />
          </Link>
        </div>
      </header>

      <main className="section-padding py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-semibold text-foreground mb-8">
            Mentions légales
          </h1>

          <div className="space-y-8 text-muted leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Éditeur du site
              </h2>
              <p>
                {SITE.name}
                <br />
                Email : {SITE.email}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Hébergement
              </h2>
              <p>
                Ce site est hébergé par Cloudflare, Inc.
                <br />
                101 Townsend St, San Francisco, CA 94107, États-Unis
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Propriété intellectuelle
              </h2>
              <p>
                L&apos;ensemble du contenu de ce site (textes, images, graphismes,
                logo, icônes) est la propriété exclusive de {SITE.name}, sauf
                mention contraire. Toute reproduction est interdite sans
                autorisation préalable.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Responsabilité
              </h2>
              <p>
                {SITE.name} s&apos;efforce d&apos;assurer l&apos;exactitude des
                informations diffusées sur ce site. Toutefois, {SITE.name} ne
                pourra être tenu responsable des omissions, inexactitudes ou
                carences dans la mise à jour.
              </p>
            </section>
          </div>

          <Link
            href="/"
            className="inline-block mt-12 text-accent hover:text-accent-light transition-colors font-medium"
          >
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </main>
    </div>
  );
}
