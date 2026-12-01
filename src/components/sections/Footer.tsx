import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { FOOTER_LINKS, SITE } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-padding py-12 md:py-16 bg-ink text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
          <div>
            <Logo inverted />
            <p className="mt-4 text-sm text-white/60 leading-relaxed max-w-xs">
              {SITE.tagline}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              Navigation
            </h4>
            <nav className="flex flex-col gap-3">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/70 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              Contact
            </h4>
            <a
              href={`mailto:${SITE.email}`}
              className="text-sm text-white/70 hover:text-white transition-colors duration-200"
            >
              {SITE.email}
            </a>
            <p className="mt-3 text-sm text-white/50">
              Acquisition digitale pour les entreprises — France
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © {currentYear} {SITE.name}. Tous droits réservés.
          </p>
          <p className="text-xs text-white/40">
            Plus de clients. Pas juste plus de likes.
          </p>
        </div>
      </div>
    </footer>
  );
}
