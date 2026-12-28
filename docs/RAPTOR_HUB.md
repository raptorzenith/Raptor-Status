# Raptor Status et Raptor Hub

## Contrat 1.0

Profil provisoire de découverte 1.0, identifiant permanent `raptor-status`, type `web`, catégorie `network`, interface française. La fiche de présentation est compatible avec le répertoire local. Le bouton d’ouverture reste à intégrer et à tester dans le Hub.

## Accès web

Sur ordinateur ou mobile, ouvrir [Raptor Status](https://raptorzenith.github.io/Raptor-Status/) dans un navigateur moderne avec JavaScript et Internet. Le Hub devra vérifier l’URL HTTPS exacte de `launchUrl` avant de l’ouvrir dans le navigateur par défaut. `distribution.url` désigne la même page. Aucune commande à exécuter depuis le catalogue. Le site ne nécessite ni installation, ni compte, ni privilège administrateur. Pour le retirer, supprimer le favori éventuel. Le navigateur recharge la version publiée. Aucun profil utilisateur local à migrer.

La version SemVer de référence est `raptor.json.version`. Pour le catalogue, lire [le manifeste de la dernière release stable](https://github.com/raptorzenith/Raptor-Status/releases/latest/download/raptor.json) depuis le dépôt autorisé, vérifier le tag, les empreintes et la provenance puis résoudre les visuels au même tag. Les chemins du manifeste sont relatifs à la racine du dépôt. Les pièces jointes de la release sont à plat. La release contient manifeste, historique, notice de droits, visuels et SHA256SUMS.txt. Une empreinte seule ne prouve pas l’origine. Aucun paquet natif ni signature de l’éditeur.

## Exploitation et restauration

GitHub Pages publie docs depuis main. GitHub Actions contrôle Raptor Dev via RAPTOR_DEV_URL et écrit les mesures publiques sur live. Le dépôt ne doit contenir que des noms et annonces publics. En cas de panne, vérifier Pages, la dernière exécution de Surveillance Raptor et la date de status.json. Relancer la sonde si nécessaire. Pour restaurer le site, rétablir les fichiers de la version précédente par un nouveau commit, sans réécrire live. La version déployée sur main peut évoluer entre deux releases.

Le mode local facultatif utilise Node.js 22.13+ avec node:sqlite et Raptor-Monitor dans le dossier voisin. Lancer Monitor puis `node server.mjs`, ouvrir http://127.0.0.1:8788/ et arrêter avec Ctrl+C. Les options `--version`, `--raptor-info` et `--help` affichent respectivement la version, le manifeste public et l’aide sans démarrer le serveur. Code 0 en cas de succès, 2 pour un argument inconnu.

Avant une mise à jour locale, arrêter Status, sauvegarder son dossier avec config.json, installer les nouvelles sources à part et reporter les réglages. Vérifier la page et /status.json. En cas d’échec, revenir à la copie précédente. Pour désinstaller, retirer uniquement le programme après sauvegarde. Conserver config.json et les fichiers privés data.json et metrics.sqlite de Monitor, que Status lit sans les modifier. Ne jamais exposer le port de Monitor.

## Validation

Exécuter `node scripts/check-discovery.mjs`, `node scripts/test-local.mjs` et `node cloud.mjs --test`. Pour une livraison stable, mettre à jour le manifeste et le changelog puis pousser le tag v suivi de la version. Les autres canaux ne sont pas publiés. Le contrat officiel de Raptor-Catalog prendra la priorité dès sa disponibilité en conservant l’identifiant et les données.
