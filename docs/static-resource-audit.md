# Audit et migration des ressources statiques

Vérification effectuée le 19 décembre 2026.

## Résultats

- 30 images identifiées : 29 images référencées par les anciens pointeurs et le favicon existant. L’inventaire conserve aussi les anciennes images de catalogue inutilisées, sans réintroduire les produits supprimés.
- Les 30 images étaient déjà physiquement suivies par Git dans le dépôt local : 29 dans `docs/images`, une dans `public/favicon.png`. Leur présence sur le GitHub distant n’est pas vérifiable avec les outils disponibles ici.
- 29 images déplacées vers `public/images`, avec format, taille et empreinte SHA-256 inchangés. Aucun téléchargement d’image nécessaire, aucune image remplacée par une génération ou une autre photo. Le favicon reste à sa place.
- 13 vidéos originales téléchargées avec succès et enregistrées dans `public/videos`, y compris une vidéo archivée inutilisée. Les tailles correspondent à tous les pointeurs d’origine.
- 11 fichiers de polices originales téléchargés depuis Google Fonts, placés dans `public/fonts`, avec leurs licences SIL Open Font License.
- 0 échec de migration.
- 49 références d’import média remplacées par des chemins locaux dans 9 fichiers, plus la feuille de style distante Google Fonts remplacée par une feuille locale. Les deux préconnexions Google Fonts ont été retirées.
- Les 42 anciens pointeurs média sont conservés comme provenance ; aucun n’est importé par l’application. Aucun média statique affiché ne nécessite le CDN Lovable.
- WhatsApp reste un service externe indispensable aux achats et demandes. Les dépendances logicielles nécessitent un registre de paquets lors de leur installation, mais pas pour charger les médias du site.

## Vérifications réelles

- 54 fichiers inventoriés : 30 images, 13 vidéos, 11 polices. Taille et SHA-256 vérifiés sur les fichiers du projet, les réponses HTTP de l’aperçu et les copies incluses dans `dist/client` après compilation.
- 81 tests réussis, y compris 58 contrôles de ressources locales. Le build de production `bun run build` réussit et exécute automatiquement le contrôle des ressources.
- Les douze pages ont été ouvertes dans Chromium avec les accès au CDN Lovable et à Google Fonts bloqués. Toutes leurs images chargent ; aucune requête vers ces sources et aucune erreur de page dans ce contrôle.
- Sélection des quatre couleurs Skechers, lien Acheter vers WhatsApp et filtre Accessoires exercés sur ordinateur. Vidéo locale lisible, agrandissement de la photo Skechers et pied de page contrôlés sur téléphone, sans débordement horizontal.
- Captures avant/après de l’accueil comparées visuellement : identité, composition, photos et typographie conservées. Les animations et le rendu vidéo rendent une comparaison pixel à pixel non déterministe.
- Aucun changement de design, prix, logique métier, fonctionnalités ou architecture. Les doublons `docs/images` ont été retirés seulement après vérification des fichiers locaux de remplacement. Aucun objet CDN n’a été supprimé.

## Fiabilité future

Les nouvelles ressources originales doivent être enregistrées dans `public/images`, `public/videos` ou `public/fonts`, puis dans `public/static-resources.json` et, pour les médias utilisés, `src/data/static-assets.ts`. Le contrôle bloque un build de production si une ressource manque, est altérée sans mise à jour de son empreinte, est exclue de Git, n’est pas inventoriée ou si un import CDN est réintroduit. Il ne télécharge pas automatiquement des médias ajoutés ailleurs.

Le fichier `.gitignore` a été lu et conservé : aucun fichier média inventorié n’est exclu. Le contrôle vérifie aussi ce point. Les nouveaux fichiers sont inclus dans le commit de cette migration ; le résultat du commit est communiqué dans le message final.

## Limites GitHub et Hostinger

La branche locale est `main`. Cela ne prouve ni la branche choisie dans la connexion Lovable, ni un push reçu sur GitHub. La connexion Git n’a pas été modifiée et aucun push manuel n’a été tenté : la plateforme transmet les commits par son intégration normale après la réponse.

Action de vérification : Lovable → Project settings → Git, vérifier la branche sélectionnée et le statut de synchronisation ; sur GitHub, vérifier ensuite le dernier commit et les dossiers `public/images`, `public/videos` et `public/fonts`.

La compilation actuelle produit une application TanStack Start avec rendu serveur, ciblant `cloudflare-module`, et non un simple export HTML pour hébergement mutualisé. Tous les médias sont désormais autonomes, mais le déploiement complet sur Hostinger dépend de l’offre et de l’environnement d’exécution. Aucun accès Hostinger n’était disponible : son déploiement et sa compatibilité ne sont pas confirmés. Aucune conversion d’architecture n’a été effectuée. Il reste à vérifier votre formule Hostinger et à déployer l’application complète avec un environnement compatible, pas uniquement le dossier `public`.
