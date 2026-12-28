# RAPTOR

Maintenir raptor.json, docs/RAPTOR_HUB.md et RAPTOR_HUB_STATUS.md. Tester avec node scripts/check-discovery.mjs. Respecter le contrat provisoire 1.0 puis la [spécification officielle](https://github.com/raptorzenith/Raptor-Catalog) dès sa publication. Préserver le fonctionnement autonome et les données utilisateur.
Conserver l’identifiant raptor-status et le [profil web provisoire 1.0](docs/RAPTOR_HUB.md#contrat-10). À chaque livraison, vérifier le schéma officiel, synchroniser SemVer depuis raptor.json avec CHANGELOG.md et le tag, tester les deux modes et publier les empreintes. Ne jamais modifier le catalogue depuis ce dépôt.

Valider raptor.json contre le [schéma RAPTOR 1.0 vérifié](https://github.com/raptorzenith/Raptor-Catalog/blob/fa47584d04c9ca09965f6d0bf7e791e64b98ffaf/schemas/raptor.schema.json). Lors d’une migration, vérifier le schéma publié et mettre à jour cette référence et les tests.
