const express = require('express');
const { createHandler } = require('graphql-http/lib/use/express');
const { buildSchema } = require('graphql');

const schema = buildSchema(`### ETRES VIVANTS ###

enum Espece {
  HUMAIN
  ELFE
  ORC
  GNOME
}

enum TypeMonstre {
  ARAIGNEE
  ZOMBIE
  SQUELETTE
}

interface EtreVivant {
  id: ID!
  nom: String!
  vie: Int!
  courage: Int!
  intelligence: Int!
  charisme: Int!
  adresse: Int!
  puissance: Int!
  experience: Int!
  or: Int!
  inventaire: [Objet!]!
}

interface Personnage implements EtreVivant {
  id: ID!
  nom: String!
  vie: Int!
  courage: Int!
  intelligence: Int!
  charisme: Int!
  adresse: Int!
  puissance: Int!
  experience: Int!
  or: Int!
  inventaire: [Objet!]!
  espece: Espece!
  lieu: Lieu!
}

type Joueur implements Personnage & EtreVivant {
  id: ID!
  nom: String!
  vie: Int!
  courage: Int!
  intelligence: Int!
  charisme: Int!
  adresse: Int!
  puissance: Int!
  experience: Int!
  or: Int!
  inventaire: [Objet!]!
  espece: Espece!
  lieu: Lieu!
}

type PNJ implements Personnage & EtreVivant {
  id: ID!
  nom: String!
  vie: Int!
  courage: Int!
  intelligence: Int!
  charisme: Int!
  adresse: Int!
  puissance: Int!
  experience: Int!
  or: Int!
  inventaire: [Objet!]!
  espece: Espece!
  lieu: Lieu
}

type Monstre implements EtreVivant {
  id: ID!
  nom: String!
  vie: Int!
  courage: Int!
  intelligence: Int!
  charisme: Int!
  adresse: Int!
  puissance: Int!
  experience: Int!
  or: Int!
  inventaire: [Objet!]!
  type: TypeMonstre!
  description: String!
  initiative: Boolean!
  lieu: Lieu
}

### OBJETS ###

interface ObjetBase {
  id: ID!
  nom: String!
}

type Arme implements ObjetBase {
  id: ID!
  nom: String!
  minimum: Int! # dégats
  maximum: Int! # dégats
}

type Armure implements ObjetBase {
  id: ID!
  nom: String!
  protection: Int!
}

type ObjetQuete implements ObjetBase {
  id: ID!
  nom: String!
  description: String
}

union Objet =
    Arme
  | Armure
  | ObjetQuete

### ESPACE DE JEU ###

type Lieu {
  id: ID!
  nom: String!
  description: String!
  passages: [Passage!]!
  actions: [Action!]!
  personnages: [Personnage!]!
  monstres: [Monstre!]!
}

type Passage {
  id: ID!
  description: String!
  libre: Boolean!
  destination: Lieu!
}

### ACTIONS ###

type Action {
  id: ID!
  declencheurs: [String!]!
  condition: Condition! # condition pour réussir
  succes: Consequence! # conséquence en cas de succès
  echec: Consequence! # conséquence en cas d'échec
}

type Consequence {
  id: ID!
  description: String!
  effets: [Effet!]!
}

type EffetRien {
  _: Boolean # NOTE: champ fictif
}

type EffetTransfertObjet {
  objet: Objet!
}

type EffetRetraitObjet {
  objet: Objet!
}

type EffetVariationOr {
  montant: Int!
}

type EffetVariationPointsVie {
  montant: Int!
}

type EffetGainExperience {
  montant: Int!
}

type EffetPassage {
  passage: Passage!
  ouvert: Boolean! # true = ouvrir, false = fermer
}

type EffetApparitionEtre {
  etre: EtreVivant!
  lieu: Lieu!
}

type EffetDeplacementEtre {
  etre: EtreVivant!
  lieu: Lieu!
}

union Effet =
    EffetRien
  | EffetTransfertObjet
  | EffetRetraitObjet
  | EffetVariationOr
  | EffetVariationPointsVie
  | EffetGainExperience
  | EffetPassage
  | EffetApparitionEtre
  | EffetDeplacementEtre

type ConditionReussiteAssuree {
  _: Boolean # NOTE: champ fictif
}

type ConditionEchecAssure {
  _: Boolean # NOTE: champ fictif
}

enum Caracteristique {
  COURAGE
  INTELLIGENCE
  CHARISME
  ADRESSE
  PUISSANCE
}

type ConditionTestCaracteristique {
  caracteristique: Caracteristique!
  bonus: Int # négatif pour les malus
}

type ConditionPossessionObjetQuete {
  objet: ObjetQuete!
}

type ConditionPossessionOr {
  minimum: Int!
}

type ConditionNiveauCaracteristique {
  caracteristique: Caracteristique!
  minimum: Int!
}

type ConditionEspece {
  espece: Espece!
}

type ConditionPresencePersonnage {
  personnage: PNJ!
}

type ConditionConjonction {
  gauche: Condition!
  droite: Condition!
}

type ConditionDisjonction {
  gauche: Condition!
  droite: Condition!
}

union Condition =
    ConditionReussiteAssuree
  | ConditionEchecAssure
  | ConditionTestCaracteristique
  | ConditionPossessionObjetQuete
  | ConditionPossessionOr
  | ConditionNiveauCaracteristique
  | ConditionEspece
  | ConditionPresencePersonnage
  | ConditionConjonction
  | ConditionDisjonction

### COMBAT ###

type Combat {
  victoire: Boolean!
  joueur: Joueur!
  adversaire: EtreVivant!
  description: String!
  experience: Int # gain
  or: Int # gain
}

### API ###

type Query {
  joueur: Joueur
  monstre(id: ID!): Monstre
  pnj(id: ID!): PNJ
  lieu(id: ID!): Lieu
  lieux: [Lieu]
  objet(id: ID!): Objet
  objets: [Objet]
}

type Mutation {
  deplacer(id: ID!): Lieu
  executer(declencheur: String!): Joueur
  combattre(ennemi: ID!): Combat
}`);

const root = {
  joueur: () => {
    return {
      id: '1',
      nom: 'Héros',
      vie: 100,
      espece: 'HUMAIN',
      inventaire: []
    };
  },
  lieu: ({ id }) => {
    return { id, nom: "Donjon", description: "Un lieu sombre." };
  },
  deplacer: ({ id }) => {
    console.log(`Déplacement vers le passage ${id}`);
    return { id: 'new-room', nom: 'Salle du Trône', description: 'Une grande salle.' };
  },
  combattre: ({ ennemi }) => {
    return {
      victoire: true,
      description: "Vous avez vaincu le monstre !",
      experience: 50
    };
  }
};

const app = express();
app.all('/graphql', createHandler({ schema: schema, rootValue: root }));
app.listen(8000, () => { console.log('Serveur sur http://localhost:8000/graphql'); });
