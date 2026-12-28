# Raptor Status — suivi Hub

Vérifié le 28 décembre 2026. Identifiant permanent `raptor-status`. Version 1.0.0, schéma provisoire 1.0. Compatibilité partielle avec le Hub, conformité au profil de découverte local.

- Validés localement — comparaison des sept champs de discovery.json du Hub, URL publique et capture réelle, manifeste, version CLI, visuels, disponibilité, incidents, rétablissement, serveur autonome isolé, erreurs HTTP et confidentialité.
- Publication — contrôle automatique du tag, du changelog et des SHA-256. Aucune clé de signature fournie.
- Sans objet — installation, réparation et désinstallation natives, archives binaires et mise à jour de poste.
- Limites — le répertoire local ne transfère pas launchUrl. Les dépôts Hub et Catalog ont répondu 404 lors des vérifications. Le schéma local des paquets signés ne définit pas le manifeste web.
- À faire — adopter le schéma officiel dès publication, tester l’import depuis une release approuvée puis l’ouverture dans le navigateur depuis le Hub graphique. Préserver l’identifiant et la sonde indépendante du PC.
