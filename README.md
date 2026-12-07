# Maame

Maame est un assistant vocal en bambara : la personne parle, Maame répond à voix haute, avec des vidéos et des images à l'écran. C'est une appli web installable (PWA), servie sur **maame.classinus.com**.

Ce dépôt ne contient que Maame. Elle a été séparée de `classinus-frontend` le 06/12/2026 : la page bambara de Classinus a été copiée ici avec les composants dont elle a besoin, et tout ce qui ne sert qu'à Classinus (accueil, bibliothèque, bureau, abonnements, parrainage, appli PC et mobile) n'y est pas.

## Ce que fait le dépôt

- `/` est la page de Maame (`app/page.tsx`), derrière la porte d'installation (`components/bambara/PorteInstallationMaame.tsx`).
- `/bambara` redirige vers `/` (ancienne adresse).
- Pas de connexion ni d'inscription : un compte anonyme est créé en silence au premier passage et gardé sur le téléphone.
- `app/manifest.ts`, `app/robots.txt/route.ts` et `app/llms.txt/route.ts` donnent à Maame son manifeste, son robots.txt et son llms.txt.

## Même backend et même base que Classinus

Maame appelle le backend `classinus-backend` et la base Supabase de Classinus. Variables à définir (Vercel, ou `.env.local` en local) :

- `NEXT_PUBLIC_API_URL` : adresse du backend
- `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` : projet Supabase
- `NEXT_PUBLIC_APP_URL` : `https://maame.classinus.com` en ligne, `http://localhost:3000` en local

## Branches

- `staging` : environnement de test (backend et Supabase de test), c'est lui que sert `maame.classinus.com` pour l'instant.
- `main` : branche de production prévue pour la mise en ligne définitive. Elle existe déjà.

## Lancer en local

```
npm install
npm run dev
```

## Ce qui reste de Classinus dans ce dépôt

Les composants de chat (bulles, lecteurs, fiches) et une partie de `lib` sont des copies de ceux de Classinus : un correctif fait dans `classinus-frontend` n'arrive pas ici tout seul. Ils pourront être allégés ensuite, au fur et à mesure que la page de Maame cesse de s'en servir.

## Place dans l'écosystème Classinus

État au 7 décembre 2026. Tous les dépôts listés ici sont sous `github.com/granink`. Du code et des workflows utilisent encore l'ancien nom de propriétaire `petitboura` ; GitHub redirige ces adresses vers `granink` (vérifié le 7 décembre 2026). Seul ce qui est écrit dans les dépôts est affirmé ici : quand un rôle ou un lien n'est pas documenté, le tableau le dit.

**Ce dépôt :** Maame, un assistant vocal en bambara (appli web installable) servi sur maame.classinus.com. Il a été séparé de `classinus-frontend` le 6 décembre 2026.

| Dépôt | Rôle | Liens avec les autres |
|---|---|---|
| `classinus-frontend` | Interface de Classinus (Next.js 14, React 18, TypeScript). La même base de code sert le site web, les applis Android et iOS (Capacitor) et l'appli Windows (Electron). | Appelle `classinus-backend` (variable `NEXT_PUBLIC_API_URL`) et Supabase. Son workflow `ota.yml` publie les mises à jour Android à distance dans `classinus-updates` à chaque push sur `main`. Son workflow `publier-pc.yml` publie les installeurs Windows dans `classinus-updates-pc` quand une étiquette `pc-vX.Y.Z` est poussée, et récupère `class-tech` pour embarquer le relais téléphone dans l'installeur. |
| `classinus-backend` | L'API FastAPI de Classinus : moteurs IA, outils, traitement de documents et services MCP. Elle contient aussi le service de boîtes isolées (`boites_service`) utilisé pour l'exécution de code et l'outil navigateur. | Utilisée par `classinus-frontend`, par `maame-frontend` et par `thonny-classinus`. Les instructions propres à Thonny données à l'IA sont ici, dans `core/consignes_thonny.txt`. |
| `classinus-mobile` | Référence historique : les projets natifs d'origine Android (Kotlin) et iOS (Swift). La plupart des capacités ont migré vers des plugins Capacitor dans `classinus-frontend` (état noté le 26 août 2026). Le code ne prouve pas qu'une fonctionnalité est déployée aujourd'hui. | Ses capacités vivent désormais surtout dans `classinus-frontend`. |
| `classinus-updates` | Sert les mises à jour à distance de l'appli Android : un fichier `latest.json` et un `bundle.zip` par version en release. Aucun code source. | Alimenté automatiquement par le workflow `ota.yml` de `classinus-frontend`. Indépendant de `classinus-updates-pc`. Rien ne s'y modifie à la main. |
| `classinus-updates-pc` | Héberge les installeurs Windows de l'appli PC de Classinus (`Classinus-Setup-X.Y.Z.exe`) et les fichiers de description lus par electron-updater. Aucun code source. | Alimenté automatiquement par le workflow `publier-pc.yml` de `classinus-frontend`. Indépendant de `classinus-updates`. Rien ne s'y modifie à la main. |
| `thonny-classinus` | Un plugin Thonny qui ajoute un panneau Classinus à droite de l'éditeur, pour qu'un élève questionne Classinus sur son code et ses erreurs. | Parle au serveur Classinus (`CLASSINUS_BACKEND_URL`) et au service de connexion (`CLASSINUS_SUPABASE_URL`). Le serveur ajoute lui-même les instructions Thonny (`core/consignes_thonny.txt` dans `classinus-backend`). |
| `class-tech` | Diagnostic technique intelligent, d'abord pour les téléphones puis pour les PC, par un modèle IA. Son README indique que le dépôt est en construction. | Le workflow `publier-pc.yml` de `classinus-frontend` récupère ce dépôt et lance son script `relais/construire_exe.py` pour embarquer le relais téléphone dans l'installeur Windows. Ses autres liens avec Classinus ne sont pas encore documentés. |
| `maame-frontend` | Maame, un assistant vocal en bambara (appli web installable) servi sur maame.classinus.com. Il a été séparé de `classinus-frontend` le 6 décembre 2026. | Utilise `classinus-backend` et le projet Supabase de Classinus. Ses composants de chat sont des copies de ceux de `classinus-frontend` : un correctif fait là-bas n'arrive pas ici tout seul. |
| classinus-docs (private) | Dépôt privé de la documentation interne de Classinus : registres de chantiers, notes de session, originaux archivés et inventaire de migration. Non lisible par le public. | Reçoit les documents internes sortis des dépôts ci-dessus. |
| classinus-update (without the final s) | Un fork de `classinus-updates`. Son rôle n'est pas documenté. | Inconnu. |
| the four `-ancien-fork` repositories | Forks de `classinus-backend`, `classinus-frontend`, `classinus-updates` et `thonny-classinus`, décrits dans l'inventaire de migration comme des instantanés historiques. Leur usage actuel n'est pas documenté. | Inconnu. |

## Place in the Classinus ecosystem

State on 7 December 2026. All repositories listed here are under `github.com/granink`. Some code and workflows still use the former owner name `petitboura`; GitHub redirects those addresses to `granink` (checked on 7 December 2026). Only what is written in the repositories is stated here: where a role or a link is not documented, the table says so.

**This repository:** Maame, a voice assistant in Bambara (installable web app) served at maame.classinus.com. It was split from `classinus-frontend` on 6 December 2026.

| Repository | Role | Links with the others |
|---|---|---|
| `classinus-frontend` | The Classinus interface (Next.js 14, React 18, TypeScript). The same code base is used for the website, the Android and iOS apps (Capacitor) and the Windows app (Electron). | Calls `classinus-backend` (variable `NEXT_PUBLIC_API_URL`) and Supabase. Its workflow `ota.yml` publishes the Android over-the-air updates in `classinus-updates` on each push to `main`. Its workflow `publier-pc.yml` publishes the Windows installers in `classinus-updates-pc` when a `pc-vX.Y.Z` tag is pushed, and fetches `class-tech` to embed the phone relay in the installer. |
| `classinus-backend` | The FastAPI API behind Classinus: AI engines, tools, document processing and MCP services. It also contains the sealed-box service (`boites_service`) used for code execution and the browser tool. | Used by `classinus-frontend`, by `maame-frontend` and by `thonny-classinus`. The Thonny-specific instructions given to the AI live here, in `core/consignes_thonny.txt`. |
| `classinus-mobile` | Historical reference: the original native Android (Kotlin) and iOS (Swift) projects. Most capabilities were migrated to Capacitor plugins in `classinus-frontend` (status recorded on 26 August 2026). The code does not prove that a feature is deployed today. | Its capabilities now live mostly in `classinus-frontend`. |
| `classinus-updates` | Serves the over-the-air updates of the Android app: a `latest.json` file and one `bundle.zip` release per version. It contains no source code. | Filled automatically by the workflow `ota.yml` of `classinus-frontend`. Independent from `classinus-updates-pc`. Nothing is edited by hand here. |
| `classinus-updates-pc` | Hosts the Windows installers of the Classinus PC app (`Classinus-Setup-X.Y.Z.exe`) and the description files read by electron-updater. It contains no source code. | Filled automatically by the workflow `publier-pc.yml` of `classinus-frontend`. Independent from `classinus-updates`. Nothing is edited by hand here. |
| `thonny-classinus` | A Thonny plugin that adds a Classinus panel to the right of the editor, so a student can ask Classinus about their code and errors. | Talks to the Classinus server (`CLASSINUS_BACKEND_URL`) and to the sign-in service (`CLASSINUS_SUPABASE_URL`). The server adds the Thonny instructions itself (`core/consignes_thonny.txt` in `classinus-backend`). |
| `class-tech` | Intelligent technical diagnostics, starting with phones and then PCs, powered by an AI model. Its README states that the repository is under construction. | The workflow `publier-pc.yml` of `classinus-frontend` fetches this repository and runs its `relais/construire_exe.py` script to embed the phone relay in the Windows installer. Its other links with Classinus are not documented yet. |
| `maame-frontend` | Maame, a voice assistant in Bambara (installable web app) served at maame.classinus.com. It was split from `classinus-frontend` on 6 December 2026. | Uses `classinus-backend` and the Supabase project of Classinus. Its chat components are copies of those of `classinus-frontend`, so a fix made there does not arrive here by itself. |
| classinus-docs (private) | Private repository for the internal documentation of Classinus: work registers, session notes, archived originals and the migration inventory. Not readable by the public. | Receives the internal documents moved out of the repositories above. |
| classinus-update (without the final s) | A fork of `classinus-updates`. Its role is not documented. | Unknown. |
| the four `-ancien-fork` repositories | Forks of `classinus-backend`, `classinus-frontend`, `classinus-updates` and `thonny-classinus`, described in the migration inventory as historical snapshots. Their current use is not documented. | Unknown. |
