// Maame (dépôt à part depuis le 06/12/2026) : ce dépôt ne sert que Maame, quelle que soit l'adresse visitée
// (maame.classinus.com, adresse de test Vercel ou localhost). Ces fonctions existent encore parce que des composants
// copiés de la page bambara de Classinus les appellent ; ici elles répondent toujours « c'est Maame ».

export function estHoteMaame(_hote?: string | null): boolean {
  return true;
}

// Côté navigateur seulement : faux sur le serveur, comme avant.
export function estMaameDansNavigateur(): boolean {
  return typeof window !== "undefined";
}
