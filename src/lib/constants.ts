export const SITE = {
  name: "Upward",
  tagline: "Agence d'acquisition digitale pour les entreprises qui veulent grandir.",
  description:
    "Upward accompagne les entreprises dans la génération de clients grâce à la publicité en ligne. Campagnes Meta Ads, création publicitaire et système d'acquisition pensé pour convertir.",
  url: "https://upward.fr",
  calendlyUrl: "https://calendly.com",
  email: "contact@upward.fr",
} as const;

export const NAV_LINKS = [
  { label: "Accueil", href: "#accueil" },
  { label: "Méthode", href: "#methode" },
  { label: "Services", href: "#prestations" },
  { label: "Pourquoi Upward", href: "#pourquoi" },
  { label: "FAQ", href: "#faq" },
] as const;

export const FOOTER_LINKS = [
  { label: "Accueil", href: "#accueil" },
  { label: "Méthode", href: "#methode" },
  { label: "Services", href: "#prestations" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/politique-confidentialite" },
] as const;
