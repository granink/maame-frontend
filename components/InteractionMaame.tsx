"use client";

import type { ReactNode } from "react";
import { ContexteRetour, useFournirContexteRetour } from "@/lib/contexteRetour";

// Remplace InteractionGlobale de Classinus (canal en direct, curseur virtuel, voix directe, appli PC) : Maame n'en a
// pas besoin. Elle ne fournit que le bouton retour du téléphone, qui ferme d'abord les fenêtres ouvertes (aperçus,
// visionneuses) avant de quitter la page.
export function InteractionMaame({ children }: { children: ReactNode }) {
  const retour = useFournirContexteRetour();
  return <ContexteRetour.Provider value={retour}>{children}</ContexteRetour.Provider>;
}
