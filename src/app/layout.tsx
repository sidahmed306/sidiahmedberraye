import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { profile } from "@/data/profile";

// Code de vérification Google Search Console (méthode « Balise HTML »).
// Colle ici uniquement la valeur de content="..." donnée par Google.
const GOOGLE_SITE_VERIFICATION = "rZAuUBNU9u0fhgEpmQtwbtTpyENLfS7Z2H-UcfC8q2s";

const title = "SIDIAHMED BERRAYE — Administrateur Systèmes, Réseaux & Développement";
const description =
  "Portfolio et CV de SIDIAHMED BERRAYE (Sidahmed Berraye), à Nouakchott, Mauritanie : administrateur systèmes, réseaux & développement, base solide en cybersécurité, certifié AWS (DevOps, CI/CD). Fondateur de Mauritanie Concierge, étudiant à l'ISCAE, stages à la BCM, la SNIM et la SNDE.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  applicationName: "SIDIAHMED BERRAYE",
  keywords: [
    ...profile.alternateNames,
    "Berraye",
    "Sidiahmed",
    "SIDIAHMED BERRAYE CV",
    "Administrateur systèmes",
    "Réseaux",
    "Cybersécurité",
    "AWS",
    "DevOps",
    "CI/CD",
    "Mauritanie Concierge",
    "ISCAE",
    "Nouakchott",
    "Mauritanie",
    "Portfolio",
  ],
  authors: [{ name: "SIDIAHMED BERRAYE", url: profile.siteUrl }],
  creator: "SIDIAHMED BERRAYE",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "SIDIAHMED BERRAYE",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    title,
    description,
    firstName: "Sidiahmed",
    lastName: "Berraye",
    images: [{ url: profile.photoUrl ?? "/photo_portfolio.jpg", width: 451, height: 528, alt: "SIDIAHMED BERRAYE" }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [profile.photoUrl ?? "/photo_portfolio.jpg"],
  },
  ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
};

// Fiche « Personne » lisible par Google (données structurées schema.org)
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "SIDIAHMED BERRAYE",
  alternateName: profile.alternateNames,
  givenName: "Sidiahmed",
  familyName: "Berraye",
  url: profile.siteUrl,
  image: `${profile.siteUrl}${profile.photoUrl ?? "/photo_portfolio.jpg"}`,
  jobTitle: "Administrateur Systèmes, Réseaux & Développement",
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Nouakchott", addressCountry: "MR" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "ISCAE Nouakchott" },
  founder: { "@type": "Organization", name: "Mauritanie Concierge", url: "https://mauritanieconcierge.com" },
  knowsAbout: ["Administration systèmes", "Réseaux", "Cybersécurité", "AWS", "DevOps", "CI/CD", "Développement backend", "Merise"],
  knowsLanguage: ["ar", "fr", "en"],
  sameAs: [profile.linkedin, profile.github, "https://mauritanieconcierge.com"],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var c=document.documentElement.classList;c.remove('dark','light');c.add(t==='light'?'light':'dark');}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="bg-terminal-bg text-terminal-text antialiased">
        <ThemeProvider>
          <LangProvider>{children}</LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
