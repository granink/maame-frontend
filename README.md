# Maame

Maame est un assistant vocal en bambara : la personne parle, Maame répond à voix haute, avec des vidéos et des images à l'écran. C'est une appli web installable (PWA), servie sur **maame.classinus.com**.

Ce dépôt ne contient que Maame. Elle a été séparée de `classinus-frontend` le 06/12/2026 : la page bambara de Classinus a été copiée ici avec les composants dont elle a besoin, et tout ce qui ne sert qu'à Classinus (accueil, bibliothèque, bureau, abonnements, parrainage, appli PC et mobile) n'y est pas.

## Ce que fait le dépôt

- `/` est la page de Maame (`app/page.tsx`), derrière la porte d'installation (`components/bambara/PorteInstallationMaame.tsx`).
- `/bambara` redirige vers `/` (ancienne adresse).
- Pas de connexion ni d'inscription : un compte anonyme est créé en silence au premier passage et gardé sur le téléphone.
- Le fonctionnement de la page est décrit dans `docs/PAGE_BAMBARA.fr.md` (et `docs/PAGE_BAMBARA.md` en anglais), le suivi des chantiers dans `chantiers/`.
- `app/manifest.ts`, `app/robots.txt/route.ts` et `app/llms.txt/route.ts` donnent à Maame son manifeste, son robots.txt et son llms.txt.

## Même backend et même base que Classinus

Maame appelle le backend `classinus-backend` et la base Supabase de Classinus. Variables à définir (Vercel, ou `.env.local` en local) :

- `NEXT_PUBLIC_API_URL` : adresse du backend
- `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` : projet Supabase
- `NEXT_PUBLIC_APP_URL` : `https://maame.classinus.com` en ligne, `http://localhost:3000` en local

## Branches

- `staging` : environnement de test (backend et Supabase de test), c'est lui que sert `maame.classinus.com` pour l'instant.
- `main` : production, à créer le jour de la mise en ligne.

## Lancer en local

```
npm install
npm run dev
```

## Ce qui reste de Classinus dans ce dépôt

Les composants de chat (bulles, lecteurs, fiches) et une partie de `lib` sont des copies de ceux de Classinus : un correctif fait dans `classinus-frontend` n'arrive pas ici tout seul. Ils pourront être allégés ensuite, au fur et à mesure que la page de Maame cesse de s'en servir.
