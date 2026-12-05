import type { MetadataRoute } from "next";
import { headers } from "next/headers";

// Manifeste de Maame (nom, icônes en noir et blanc, fond blanc). L'installation est toujours proposée, y compris sur
// Android mobile : Maame n'a pas d'appli native, la PWA est sa seule façon d'être installée.
function manifesteMaame(hote: string): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Maame",
    short_name: "Maame",
    description: "Parle, Maame te répond.",
    lang: "fr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    // Permet à la page de savoir, depuis le navigateur, que Maame est déjà installée (getInstalledRelatedApps, voir
    // components/bambara/PorteInstallationMaame.tsx).
    related_applications: [{ platform: "webapp", url: `https://${hote}/manifest.webmanifest` }],
    icons: [
      { src: "/maame/icone-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/maame/icone-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/maame/icone-192-maskable.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/maame/icone-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

export default function manifest(): MetadataRoute.Manifest {
  const hote = headers().get("host") || "";
  return manifesteMaame(hote);
}
