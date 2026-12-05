import { redirect } from "next/navigation";

// Dans Maame, la page bambara EST l'accueil (app/page.tsx). Cette ancienne adresse garde les liens existants.
export default function AncienneAdresseBambara() {
  redirect("/");
}
