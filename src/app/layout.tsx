import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — Acquisition de clients pour menuisiers`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "menuiserie",
    "acquisition clients menuiserie",
    "publicité menuisier",
    "Meta Ads menuiserie",
    "leads menuiserie",
    "demandes de devis menuiserie",
    "marketing menuiserie",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Plus de demandes de devis pour les menuisiers`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Acquisition de clients pour menuisiers`,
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
    <html lang="fr" className={inter.variable}>
      <body className="font-sans">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
