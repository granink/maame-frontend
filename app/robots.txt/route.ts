import { PAGES_PRIVEES, TOUS_LES_ROBOTS_IA } from "@/lib/robotsAdresses";

// robots.txt de Maame. Mêmes règles d'exploration que celles écrites dans lib/robotsAdresses.ts, sans ligne Sitemap :
// la seule page publique de Maame est son accueil.
export const dynamic = "force-static";

export function GET(): Response {
  const groupe = (agent: string): string[] => [
    `User-Agent: ${agent}`,
    "Allow: /",
    ...PAGES_PRIVEES.map((page) => `Disallow: ${page}`),
    "",
  ];
  const lignes = ["*", ...TOUS_LES_ROBOTS_IA].flatMap(groupe);
  return new Response(`${lignes.join("\n").trimEnd()}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
