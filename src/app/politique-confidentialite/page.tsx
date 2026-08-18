import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { SITE } from "@/lib/constants";

export const metadata = {
  title: "Politique de confidentialité",
};

export default function PolitiqueConfidentialite() {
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
            Politique de confidentialité
          </h1>

          <div className="space-y-8 text-muted leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Collecte des données
              </h2>
              <p>
                Lorsque vous remplissez le formulaire de contact, nous
                collectons les informations que vous nous transmettez
                volontairement : nom, entreprise, email, téléphone et message.
                Ces données sont utilisées uniquement pour répondre à votre
                demande et évaluer si nos services peuvent correspondre à vos
                besoins.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Utilisation des données
              </h2>
              <p>
                Vos données personnelles ne sont ni vendues, ni louées, ni
                cédées à des tiers. Elles sont utilisées exclusivement dans le
                cadre de la relation commerciale avec {SITE.name}.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Conservation
              </h2>
              <p>
                Vos données sont conservées pendant la durée nécessaire au
                traitement de votre demande, puis archivées conformément aux
                obligations légales.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Vos droits
              </h2>
              <p>
                Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès,
                de rectification, de suppression et de portabilité de vos
                données. Pour exercer ces droits, contactez-nous à{" "}
                <a href={`mailto:${SITE.email}`} className="text-accent hover:underline">
                  {SITE.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Cookies
              </h2>
              <p>
                Ce site n&apos;utilise pas de cookies de tracking ou de
                publicité. Seuls des cookies techniques essentiels au
                fonctionnement du site peuvent être utilisés.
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
