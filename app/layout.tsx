import type { Metadata, Viewport } from "next";
import "@fontsource/fraunces/latin-500.css";
import "@fontsource/fraunces/latin-600.css";
import "@fontsource/fraunces/latin-700.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./globals.css";
import "./polices.css";
import "./polices-lecture.css";
import "katex/dist/katex.min.css";
import "mathlive/fonts.css";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";
import { ReveilBackend } from "@/components/ReveilBackend";
import { InternationalisationGlobale } from "@/components/InternationalisationGlobale";
import { BarresDefilement } from "@/components/BarresDefilement";
import { GardienLiensSortants } from "@/components/GardienLiensSortants";
import { VisionneurGlobalRacine } from "@/components/VisionneurGlobalRacine";
import { InteractionMaame } from "@/components/InteractionMaame";
import { IndicateurTelechargements } from "@/components/IndicateurTelechargements";
import { FournisseurRequetes } from "@/lib/reactQuery";

// Maame (dépôt à part depuis le 06/12/2026, demande de Bourama) : ce dépôt ne contient que l'appli Maame, séparée de
// Classinus. Elle reprend les composants de la page bambara de Classinus, copiés ici ; ce qui ne sert qu'à Classinus
// (accueil, bibliothèque, bureau, abonnements, parrainage, mise à jour de l'appli native...) n'y est pas.
// Le layout racine ne garde que ce dont la page de Maame a besoin pour fonctionner.

// Le clavier du téléphone se pose par dessus la page au lieu de la rétrécir (18/11/2026) : sans cela, ouvrir le champ
// d'écriture écrase la bulle. Le décalage au dessus du clavier est fait par lib/useDecalageClavier.ts.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "overlays-content",
  themeColor: "#ffffff",
};

const DESCRIPTION_MAAME =
  "Maame est un assistant vocal en bambara : parle, Maame te répond à voix haute, avec des vidéos et des images.";

// Adresse de base : NEXT_PUBLIC_APP_URL (maame.classinus.com en ligne). Les adresses des métadonnées sont absolues,
// construites à partir d'elle.
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: "Maame",
  description: DESCRIPTION_MAAME,
  applicationName: "Maame",
  alternates: { canonical: "/" },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Maame" },
  other: { "mobile-web-app-capable": "yes" },
  icons: { icon: "/maame/icone-192.png", apple: "/maame/apple-icon.png" },
  openGraph: {
    title: "Maame",
    siteName: "Maame",
    description: DESCRIPTION_MAAME,
    url: "/",
    type: "website",
    locale: "fr_FR",
    images: [{ url: "/maame/partage.png", width: 1200, height: 630, alt: "Maame, parle, Maame te répond." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maame",
    description: DESCRIPTION_MAAME,
    images: ["/maame/partage.png"],
  },
};

export default function RacineLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" translate="no" suppressHydrationWarning>
      <head>
        {/* Thème clair/sombre posé avant le premier affichage, pour éviter un flash (voir lib/useTheme.ts). */}
        <script src="/dj-anti-flash-theme.js" />
        {/* Repère data-maame posé avant le premier affichage, voir public/maame-hote.js. */}
        <script src="/maame-hote.js" />
      </head>
      <body className="min-h-screen bg-dj-fond font-sans text-dj-texte antialiased">
        <ServiceWorkerRegistration />
        <ReveilBackend />
        <FournisseurRequetes>
          <InteractionMaame>{children}</InteractionMaame>
        </FournisseurRequetes>
        <GardienLiensSortants />
        <IndicateurTelechargements />
        <VisionneurGlobalRacine />
        <InternationalisationGlobale />
        <BarresDefilement />
      </body>
    </html>
  );
}
