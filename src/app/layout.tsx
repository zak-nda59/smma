import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/constants";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — Acquisition de clients pour les entreprises`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "agence acquisition",
    "Meta Ads",
    "publicité Facebook Instagram",
    "génération de leads",
    "agence marketing",
    "acquisition clients",
    "Upward",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Plus de clients grâce à la publicité en ligne`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Acquisition de clients pour les entreprises`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={manrope.variable}>
      <body className="font-sans">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
