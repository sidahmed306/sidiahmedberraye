import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "SIDIAHMED BERRAYE — Administrateur Systèmes, Réseaux & Développement",
  description:
    "Portfolio et CV de SIDIAHMED BERRAYE, étudiant en Licence 3 d'Informatique de Gestion à l'ISCAE (Nouakchott), administrateur systèmes, réseaux & développement, avec une base solide en cybersécurité. Certifié AWS (DevOps, CI/CD). Stages à la BCM, à la SNIM et à la SNDE.",
  keywords: [
    "SIDIAHMED BERRAYE",
    "Administrateur systèmes",
    "Réseaux",
    "Cybersécurité",
    "AWS",
    "DevOps",
    "Next.js",
    "React",
    "Laravel",
    "Nouakchott",
    "Mauritanie",
    "Portfolio",
  ],
  authors: [{ name: "SIDIAHMED BERRAYE" }],
  openGraph: {
    title: "SIDIAHMED BERRAYE — Administrateur Systèmes, Réseaux & Développement",
    description: "Administrateur systèmes, réseaux & développement — cybersécurité, AWS. Nouakchott, Mauritanie.",
    type: "website",
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var c=document.documentElement.classList;c.remove('dark','light');c.add(t==='light'?'light':'dark');}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-terminal-bg text-terminal-text antialiased">
        <ThemeProvider>
          <LangProvider>{children}</LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
