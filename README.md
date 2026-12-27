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

https://raptorzenith.github.io/Raptor-Status/ sert docs sur main. Pour transmettre les mesures, lancez Publier.cmd sur la machine de Monitor avec Git Credential Manager connecté au compte ayant accès en écriture. Laissez cette fenêtre ouverte. Ctrl+C arrête les mises à jour. Relancez après redémarrage. Le serveur local sur 8788 est facultatif pour Pages.

Toutes les cinq minutes, publish.mjs écrit uniquement les données filtrées et la date de publication dans status.json sur la branche publique live. Les versions antérieures restent dans Git. Gardez les noms et annonces publics, sans secrets. La page consulte cette branche chaque minute. Le cache de GitHub peut retarder la mise à jour. Après quinze minutes sans contrôle, le statut devient inconnu.
