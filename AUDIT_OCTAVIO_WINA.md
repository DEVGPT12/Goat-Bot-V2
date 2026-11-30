# Audit et modernisation — Octavio Wina

Branche de travail : `octavio-wina/modernisation-v1`

## Périmètre vérifié

- Architecture de commandes : `scripts/cmds/*.js`, chargement dynamique et rôles déjà présents.
- Configuration générale : `config.json`.
- Configuration des commandes : `configCommands.json`.
- Dépendances et scripts : `package.json`.
- Internationalisation globale : `languages/en.lang`, `languages/vi.lang` et `languages/makeFuncGetLangs.js`.
- Démarrage : `index.js` lance `Goat.js`.

## Constats prioritaires

1. **Langue française non encore intégrée** : la configuration du dépôt est en anglais et les fichiers de langue présents sont anglais et vietnamien. Ne pas passer la configuration à `fr` avant d'ajouter un vrai fichier français et un mécanisme de repli par clé.
2. **Démarrage Render à préparer** : le script npm actuel utilise la syntaxe Windows `set NODE_ENV=...`. Render exécute les commandes dans un environnement Linux ; le script de démarrage doit être corrigé et testé avant le déploiement.
3. **Version Node.js ancienne** : le manifeste cible Node.js 16. Une montée de version doit être testée avec les modules natifs (notamment `canvas` et `sqlite3`) avant de changer le runtime.
4. **Persistance** : les sessions, fichiers de configuration et données locales ne doivent pas dépendre du disque éphémère d'un service Render. Il faudra définir une stratégie de stockage persistant et sauvegardes avant la mise en production.
5. **Connexion Facebook** : le projet repose sur une API Messenger non officielle. La stabilité et la conformité aux règles de Facebook ne sont pas garanties ; un compte peut être restreint. Éviter le spam, les envois massifs et les automatisations intrusives.
6. **Clés et configuration** : aucune clé, valeur de configuration ou identifiant n'a été modifié dans cette première passe. Les secrets ne devront pas être copiés dans les journaux ou dans le code ajouté.

## Première livraison

Commandes ajoutées :

- `ping` : statut et mesure indicative du temps de réponse.
- `uptime` : durée d'exécution, mémoire et version Node.js.
- `botinfo` : nom, version, nombre de commandes et préfixe du groupe.

Les nouvelles commandes utilisent le format de réponse Octavio Wina et déclarent explicitement leur auteur. Les crédits et mentions de l'auteur original du framework doivent rester intacts.

## Prochaines étapes

- Compléter le support français avec repli automatique vers l'anglais pour les clés non traduites.
- Auditer les commandes existantes par catégorie, puis corriger les bugs avec tests ciblés.
- Ajouter les commandes de modération, sécurité, productivité, jeux et IA après vérification des doublons.
- Corriger le démarrage Linux et préparer le stockage avant Render.
- Tester les commandes dans un groupe Messenger de test avant fusion vers `main`.

## Vérifications de cette passe

- Inspection statique des signatures et conventions des commandes existantes.
- Les commandes ajoutées doivent encore être exécutées dans l'environnement réel Goat-Bot avant fusion.
- Aucun changement n'a été poussé sur `main`.
