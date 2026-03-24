# TP 6b - GraphQL

Travail déposé du groupe 7 :
- AKKAYA Tolunay <tolunay.akkaya@etu.univ-orleans.fr>
- BLONDEL Dorian <dorian.blondel@etu.univ-orleans.fr>
- CRETEL Théo <theo.cretel@etu.univ-orleans.fr>
- PAUL Nicolas <nicolas.paul1@etu.univ-orleans.fr>

## Fichiers

La modélisation de l'API en GraphQL est dans le fichier `api/idl.graphql`.
Les autres fichiers `.graphql` de ce répertoire sont des requêtes, les fichiers `.json` sont les résultats attendus.

Le serveur GraphQL est dans le fichier `server.js`, pouvant être lancé par la commande `node server.js`.

## Extensions

Les combats sont disponibles sous la forme d'une mutation `combattre(id: ID!): Combat` qui simule un combat entre le joueur courant et un être vivant.
