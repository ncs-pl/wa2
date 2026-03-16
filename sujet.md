# TP numéro 6b - GraphQL

M1 Informatique, Web APIs, Université d'Orléans, 2025-2026.

- Durée : 1h30
- Usage d'IA interdit (notamment GitHub co-pilot qui doit être désactivé dans VS Code)
- Le rendu doit être fait sur le dépôt git créé à cet effet : <https://pdicost.univ-orleans.fr/git/projects/WA2026>
- Le rendu intermédiaire doit être fait à la fin de la séance de TP
- Le rendu final doit être fait avant le 24 mars 2026 à 23h59

Un fichier README.md doit être créé et doit contenir la liste des membres du groupe ainsi qu'une description de l'organisation du repératoire et des fichiers qui y sont présents.
Tout choix de conception ou précision sur le travail doit être indiqué dans ce fichier.

## Partie 1 (10 points)

Cette partie est à faire pendant la séance de TP.

Une API GraphQL est mise en place pour la gestion d'un jeu de rôle médiéval-fantastique en ligne.
Dans ce travail, la gestion de multiples joueurs et multiples parties n'est pas prise en compte et les actions du joueur peuvent modifier globalement la base de données.

Les êtres vivants qui peuplent le jeu possèdent :
- un nom,
- un nombre de point de vie courant,
- des caractéristiques numériques entre 0 et 100 : courage, intelligence, charisme, adresse et puissance,
- des points d'expérience,
- un montant de pièces d'or,
- un inventaire : une ollection d'*objets*,

Les personages qu'ils soient joueurs ou non, possèdent een plus une espèce : humain, elfe, orc, gnome.

Les monstres possèdent en plus : un type (par exemple araignée), une description et s'ils prennent l'initiative d'attaquer ou non.

Les objects sont de natures différents :
- arme (qui possède un intervalle de dégâts),
- armure (qui possède une valeur de protection),
- objet de quête.

L'espace de jeu est constitué de *lieux*, chaque lieu étant muni d'une description et de *passages* vers des lieux adjacents vers lesquels il est possible de se déplacer.
Un passage a également une description, il peut être libre ou bloqué (par exemple une porte fermée).

Outre les déplacements (c'est-à-dire prendre des passages libres) et les *combats*, il est possible d'effectuer des *actions* dans un lieu.
Une action contient d'abord une collection de *déclencheurs*, par exemple « ramasser l'épée » ou « prendre l'épée », « ouvrir le coffre », ... ; elle a également une *condition de succès* qui indique la ou les conditions pour que l'action réussisse et enfant une *conséquence* en cas d'échec et une conséquence en cas de réussite.

Une *conséquence* comprend une description et un ou plusieurs *effets*.
Un effet peut-être :
- rien (quand seule la description de la conséquence est intéressante)
- le transfert d'un objet dans l'inventaire du personnage joueur,
- le retrait d'un objet de l'inventaire du personnage joueur,
- le gain ou la perte d'un montant de pièces d'or pour le joueur,
- la oerte ou le gain de points de vie,
- le gain de points d'expérience,
- l'ouverture ou la fermeture d'un passage,
- l'apparition d'un monstre ou d'un personnage non-joueur,
- le déplacement d'un monstre ou d'un personnage non-joueur dans un autre lieu que le lieu courant.

Une condition de succès peut être :
- réussite assurée,
- échec assuré,
- un test aléatoire par rapport à une caractéristique, avec ou sans bonus ou malus,
- la possession d'un objet de quête particulier,
- la possession d'un montant minimum d'or,
- un niveau minimum d'une caractéristique,
- l'appartenance à une espèce particulière,
- la présence d'un personnage non-joueur particulier.
- la conjonction de deux conditions,
- la disjonction de deux conditions.

### Question 1

Donner des types GraphQL pour représenter les concepts ci-dessus et leurs relations.
Les mutations sont à définir également.
Le code doit être fourni dans un ou plusieurs fichiers texte suffixés par `.graphql`.

### Question 2

Écrire des requêtes qui permettront de tester es types et les mutations définis à la question précédente lorsqui'ils auront été implémentées.
Veiller à couvrir le plus exhaustivement possible les types, les mutations et leurs champs.
Nommer les requêtes de manière explicite pour faciliter leur identification.
Le code doit être fourni dans un ou plusieurs fichiers texte suffixés par `.graphql`.

### Question 3

Pour chaque requête écrite à la question précédente, indiquer dans un fichier nommé de la même façon que la requête, soit de manière textuelle, soit sous forme JSON, le résultat attendu de la requête.
Le code doit être fourni dans un ou plusieurs fichiers texte suffixés par `.md` ou `.json` (si le contenu est ds données syntaxiquement valides au format JSON).

### Question 4

Étiqueter le rendu de cette partie avec le tag `partie1`.

## Partie 2 (6 points)

### Question 5

Implémenter les types et les mutations définis à la première question soit en JavaScript/Typescript et GraphQL.js, soit en Python et Graphene.

### Question 6

Tester les types et les mutations implémentés à l'aide des requêtes écrites à la deuxième question et des résultats attendus indiqués à la troisième question.
Les tests doivent être automatisés.

### Question 7

Étiqueter le rendu de cette partie avec le tag `partie2`.

## Partie 3 (4 points)

### Question 8

Étendre ce qui précède pour permettre de gérer complètement le jeu, en ajoutant par exemple des combats.
Ces extensions devont être décrites comme dans la partie 1 avant d'être implémentées.

### Question 9

Écrire un client en ligne de commande qui permet de jouer et fournir un petit espace de jeu qui permet d'explorer les différentes possibilités de l'application.
Veiller à fournir ce qu'il faut pour que le jeu puisse être ramené à son état initial.

### Question 10

Étiqueter le rendu de cette partie avec le tag `partie3`.
