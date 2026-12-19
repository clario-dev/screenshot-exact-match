# Touré Kawoura

## Ressources statiques autonomes

Les images originales sont servies directement depuis [`public/images`](public/images), organisées par usage. Les vidéos sont dans [`public/videos`](public/videos), les polices avec leurs licences dans [`public/fonts`](public/fonts), et le favicon dans [`public/favicon.png`](public/favicon.png). Aucun de ces médias ne nécessite le CDN Lovable. Les anciens pointeurs dans `src/assets` sont conservés uniquement comme provenance, sans import dans l’application.

`public/static-resources.json` inventorie les fichiers, tailles et empreintes SHA-256. `src/data/static-assets.ts` fournit les chemins locaux à l’application. Pour toute nouvelle ressource : ajouter son fichier original dans `public`, mettre à jour ces deux inventaires, puis lancer `bun run check:assets`. Le build de production exécute aussi ce contrôle ; il échoue si une ressource manque, change sans mise à jour de son empreinte, est exclue de Git ou si un import CDN est réintroduit.

```sh
bun install
bun run test --maxWorkers=2
bun run build
```

## GitHub et hébergement

La connexion Git existante n’a pas été modifiée. La branche locale est `main` ; ce nom ne confirme pas à lui seul la branche synchronisée ni l’état distant. Vérifier ces informations dans Lovable → Project settings → Git. Les commits préparés ici sont transmis par la synchronisation normale de la plateforme ; aucun push manuel ni changement de branche n’a été effectué.

Ce projet utilise TanStack Start avec rendu côté serveur et sa configuration actuelle cible Cloudflare. La présence de tous les médias dans le dépôt rend leur affichage autonome, mais ne transforme pas l’application en simple site HTML pour un hébergement mutualisé Hostinger. La compatibilité et les commandes de démarrage Hostinger dépendent de votre formule et de son environnement d’exécution ; elles n’ont pas été vérifiées ici. Ne déposer que les fichiers `public` ne suffit pas à déployer l’application complète.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/30918347-cc0a-44b3-a1a7-1aed56780c82).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: Lovable’s existing Git integration handles synchronisation; verify its status in Project settings → Git.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
