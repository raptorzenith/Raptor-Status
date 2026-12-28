# Raptor Status

Gardez les deux dossiers côte à côte sur la même machine avec Node.js 22.13+ incluant node:sqlite. Lancez Demarrer.cmd dans Raptor-Monitor puis dans Raptor-Status. Ouvrez http://127.0.0.1:8788/ et gardez les deux processus actifs. Pour publier, configurez un proxy HTTPS vers le port 8788 uniquement. Gardez le port 8787 et les dossiers privés.

Modifiez config.json en UTF-8. Chaque clé de services est le nom unique dans Monitor et sa valeur est le libellé public. Les nouveaux services restent privés par défaut. Les maintenances sont des annonces globales. Exemple de configuration complète à adapter avant usage.

~~~json
{
  "services": {"Raptor Dev": "Raptor Dev"},
  "maintenances": [
    {"title": "Mise à jour", "start": "2027-01-15T02:00:00+01:00", "end": "2027-01-15T03:00:00+01:00"}
  ]
}
~~~

La page relit les données toutes les 15 secondes avec un cache serveur de 3 secondes. Après une minute sans mesure, le statut devient inconnu. La disponibilité compte les contrôles réussis parmi les mesures des dernières 24 heures. Les périodes sans contrôle sont exclues. Les annonces ne suspendent pas les contrôles.

Les incidents sont reconstruits par nom à partir des 100 derniers événements de Monitor, avec un maximum de 20 incidents affichés. Utilisez des noms uniques et stables sans le séparateur « — ». Réutiliser un nom peut rattacher des incidents anciens au nouveau service.

## GitHub Pages

https://raptorzenith.github.io/Raptor-Status/ sert docs sur main. Le workflow .github/workflows/status.yml contrôle Raptor Dev toutes les cinq minutes environ depuis GitHub, même si le PC est éteint. Lancement manuel possible dans Actions → Surveillance Raptor. Les exécutions planifiées peuvent être retardées. La page indique un état inconnu après quinze minutes sans mesure récente.

Le contrôle utilise la variable de dépôt RAPTOR_DEV_URL (URL HTTPS publique sans secret), un délai de huit secondes et accepte les réponses 200 à 399 sans suivre les redirections. Les résultats, incidents et maintenances sont publics sur la branche live. La disponibilité correspond aux contrôles GitHub réussis parmi les contrôles réalisés sur les dernières 24 heures. Les intervalles sans mesure sont exclus.

Pour publier une maintenance, modifier config.json puis envoyer sur main. La surveillance distante couvre uniquement Raptor Dev. Chaque service supplémentaire nécessite sa propre sonde dans cloud.mjs. Les modifications de Monitor et les alertes Discord restent locales. Publier.cmd est désactivé pour éviter les écritures concurrentes. Pour tester la logique hors ligne, utiliser node cloud.mjs --test.

## Raptor Hub

[Ouvrir Raptor Status](https://raptorzenith.github.io/Raptor-Status/) depuis un navigateur. La fiche web raptor-status respecte le profil provisoire de découverte 1.0. L’ouverture depuis le Hub reste à tester. [Guide](docs/RAPTOR_HUB.md) · [Suivi](RAPTOR_HUB_STATUS.md) · [English](README.en.md)
