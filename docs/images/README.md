# Photos et logos

Ce dossier contient les fichiers image originaux du site pour consultation dans le dépôt Git. Cliquez sur un fichier PNG, JPG ou WebP pour afficher l’image, puis utilisez le téléchargement du dépôt pour récupérer l’original.

- Identité : `toure-kawoura-logo.png`, `toure-kawoura-logo-transparent.png`, `whatsapp-logo.png`.
- Accueil : `hero-toure-kawoura.jpg`.
- Catalogue : les photos des jilbabs, de l’abaya, des chaussures, des chapeaux, des montres, du hijab et des tapis.
- Pressing : `pressing.jpg`.
- Texture graphique du pied de page : `kawoura-wordmark-sdf.png`.

Le favicon est déjà consultable dans [`public/favicon.png`](../../public/favicon.png). Les vidéos ne sont pas incluses dans ce dossier.

Ces copies ne sont pas utilisées par le site, qui continue de charger les mêmes images hébergées par Lovable. Toutes les nouvelles images, y compris les versions détourées, doivent être copiées ici. Le test `git-images.test.ts` vérifie que chaque image CDN possède une copie de même taille dans ce dossier. Les images directement servies depuis `public` sont déjà consultables dans le dépôt.