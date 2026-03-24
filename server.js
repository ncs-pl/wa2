const express = require('express');
const { createHandler } = require('graphql-http/lib/use/express');
const { buildSchema } = require('graphql');

const schema = buildSchema(`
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
  lieu: Lieu!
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
  lieu: Lieu!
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
}
`);

/// OBJETS DU JEU ///
const ESPECE_HUMAIN="HUMAIN";
const ESPECE_ELFE="ELFE";
const ESPECE_ORC="ORC";
const ESPECE_GNOME="GNOME";
const TYPE_MONSTRE_ARAIGNEE="ARAIGNEE";
const TYPE_MONSTRE_ZOMBIE="ZOMBIE";
const TYPE_MONSTRE_SQUELETTE="SQUELETTE";
const CARACTERISTIQUE_COURAGE="COURAGE";
const CARACTERISTIQUE_INTELLIGENCE="INTELLIGENCE";
const CARACTERISTIQUE_CHARISME="CHARISME";
const CARACTERISTIQUE_ADRESSE="ADRESSE";
const CARACTERISTIQUE_PUISSANCE="PUISSANCE";
const arme=(id,nom,minimum,maximum)=>({_t:"Arme",id,nom,minimum,maximum});
const armure=(id,nom,protection)=>({_t:"Armure",id,nom,protection});
const objetQuete=(id,nom,description)=>({_t:"ObjetQuete",id,nom,description});
const joueur=(id,nom,vie,courage,intelligence,charisme,adresse,puissance,experience,or,espece,lieu,inventaire)=>({_t:"Joueur",id,nom,vie,courage,intelligence,charisme,adresse,puissance,experience,or,espece,lieu,inventaire});
const pnj=(id,nom,vie,courage,intelligence,charisme,adresse,puissance,experience,or,espece,lieu,inventaire)=>({_t:"PNJ",id,nom,vie,courage,intelligence,charisme,adresse,puissance,experience,or,espece,lieu,inventaire});
const monstre=(id,nom,vie,courage,intelligence,charisme,adresse,puissance,experience,or,type,description,initiative,lieu,inventaire)=>({_t: "Monstre",id,nom,vie,courage,intelligence,charisme,adresse,puissance,experience,or,type,description,initiative,lieu,inventaire});
const effetRien=()=>({_t:"EffetRien",_:null});
const effetTransfertObjet=objet=>({_t:"EffetTransfertObjet",objet});
const effetRetraitObjet=objet=>({_t:"EffetRetraitObjet",objet});
const effetVariationOr=montant=>({_t:"EffetVariationOr",montant});
const effetVariationPointsVie=montant=>({_t:"EffetVariationPointsVie",montant});
const effetGainExperience=montant=>({_t:"EffetGainExperience",montant});
const effetPassage=(passage,ouvert)=>({_t:"EffetPassage",passage,ouvert});
const effetApparitionEtre=(etre,lieu)=>({_t:"EffetApparitionEtre",etre,lieu});
const effetDeplacementEtre=(etre,lieu)=>({_t:"EffetDeplacementEtre",etre,lieu});
const conditionReussiteAssuree=()=>({_t:"ConditionReussiteAssuree",_:null});
const conditionEchecAssure=()=>({_t:"ConditionEchecAssure",_:null});
const conditionTestCaracteristique=(caracteristique,bonus)=>({_t:"ConditionTestCaracteristique",caracteristique,bonus});
const conditionPossessionObjetQuete=objet=>({_t:"ConditionPossessionObjetQuete",objet});
const conditionPossessionOr=minimum=>({_t:"ConditionPossessionOr",minimum});
const conditionNiveauCaracteristique=(caracteristique,minimum)=>({_t:"ConditionNiveauCaracteristique",caracteristique,minimum});
const conditionEspece=espece=>({_t:"ConditionEspece",espece});
const conditionPresencePersonnage=personnage=>({_t:"ConditionPresencePersonnage",personnage});
const conditionConjonction=(gauche,droite)=>({_t:"ConditionConjonction",gauche,droite});
const conditionDisjonction=(gauche,droite)=>({_t:"ConditionDisjonction",gauche,droite});
const lieu=(id,nom,description,passages,actions,personnages,monstres)=>({_t:"Lieu",id,nom,description,passages,actions,personnages,monstres});
const passage=(id,description,libre,destination)=>({_t:"Passage",id,description,libre,destination});
const consequence=(id,description,effets)=>({_t:"Consequence",id,description,effets});
const action=(id,declencheurs,condition,succes,echec)=>({_t:"Action",id,declencheurs,condition,succes,echec});

/// GAME STATE ///
const idJoueur=n=>`joueurs/${i}`;
const idObjet=n=>`objets/${i}`;
const idLieu=n=>`lieux/${i}`;
const idPassage=n=>`passages/${i}`;
const idPnj=n=>`pnj/${i}`;
const idMonstre=n=>`monstres/${i}`;
const idConsequence=n=>`consequences/${i}`;
const idAction=n=>`actions/${i}`;
const db=()=>({joueur:{},objets:{},lieux:{},passages:{},pnjs:{},monstres:{},consequences:{},actions:{}});
const dbJoueur=d=>d.joueur;
const dbObjets=d=>d.objets;
const dbObjet=(d,i)=>dbObjets(d)[i]??null;
const dbLieux=d=>d.lieux;
const dbLieu=(d,i)=>dbLieux(d)[i]??null;
const dbPassages=d=>d.passages;
const dbPassage=(d,i)=>dbPassage(d)[i]??null;
const dbPnjs=d=>d.pnjs;
const dbPnj=(d,i)=>dbPnjs(d)[i]??null;
const dbMonstres=d=>d.monstres;
const dbMonstre=(d,i)=>dbMonstres(d)[i]??null;
const dbConsequences=d=>d.consequences;
const dbConsequence=(d,i)=>dbConsequences(d)[i]??null;
const dbActions=d=>d.actions;
const dbAction=(d,i)=>dbActions(d)[i]??null;

const _DB = {
  joueur: joueur("1", "Aldric", 85, 72, 45, 38, 61, 80, 340, 150, ESPECE_HUMAIN, "1", ["101", "102", "103"]),

  objets: {
    "101": arme("101", "Épée longue", 8, 20),
    "102": armure("102", "Cotte de mailles", 12),
    "103": objetQuete("103", "Clé du sanctuaire", "Une vieille clé en fer forgé gravée d'un symbole solaire."),
    "104": arme("104", "Dague rouillée", 2, 6),
    "105": armure("105", "Bouclier de bois", 5),
    "106": objetQuete("106", "Parchemin maudit", "Un parchemin couvert de glyphes étranges qui brûlent les yeux."),
  },

  lieux: {
    "1": { id: "1", nom: "Taverne du Sanglier Borgne", description: "Une taverne bruyante et enfumée, point de départ de bien des aventures.", passages: [], actions: [], personnages: [], monstres: [] },
    "2": { id: "2", nom: "Rue du Marché", description: "Une rue animée bordée d'étals colorés.", passagesIds: ["202", "203"], actionsIds: [], personnagesIds: [], monstresIds: [] },
    "3": { id: "3", nom: "Porte de la Cité", description: "L'entrée principale de la ville, flanquée de deux tours de guet.", passagesIds: ["203", "204"], actionsIds: [], personnagesIds: [], monstresIds: ["M2"] },
    "4": { id: "4", nom: "Forêt de Valdhorn", description: "Une forêt dense et ancienne où la lumière peine à percer le couvert des arbres.", passagesIds: ["204", "205"], actionsIds: ["A2"], personnagesIds: [], monstresIds: ["M1"] },
    "5": { id: "5", nom: "Ruines du Temple d'Arak", description: "Les vestiges d'un temple oublié, envahis par la végétation et le silence.", passagesIds: ["205", "206"], actionsIds: ["A3", "A4"], personnagesIds: ["PNJ2"], monstresIds: ["M3"] },
    "6": { id: "6", nom: "Couloir des gardes", description: "Un long couloir aux dalles usées, autrefois patrouillé par la garde royale.", passagesIds: ["206", "207"], actionsIds: [], personnagesIds: [], monstresIds: [] },
    "7": { id: "7", nom: "Salle du trésor", description: "Une pièce basse de plafond où s'entassent coffres et reliques poussiéreuses.", passagesIds: ["207", "208"], actionsIds: ["A5"], personnagesIds: ["PNJ1"], monstresIds: ["M1"] },
    "12": { id: "12", nom: "Passage secret", description: "Un étroit couloir humide creusé à même la roche, inconnu de la plupart.", passagesIds: ["208"], actionsIds: [], personnagesIds: [], monstresIds: [] },
  },

  passages: {
    "201": { id: "201", description: "Une lourde porte en chêne cerclée de fer.", libre: true, destinationId: "2" },
    "202": { id: "202", description: "Un escalier de pierre menant à la porte de la cité.", libre: true, destinationId: "3" },
    "203": { id: "203", description: "Un chemin de terre battue vers la forêt.", libre: true, destinationId: "4" },
    "204": { id: "204", description: "Un sentier escarpé menant aux ruines.", libre: true, destinationId: "5" },
    "205": { id: "205", description: "Une galerie souterraine.", libre: true, destinationId: "6" },
    "206": { id: "206", description: "Une porte de fer oxydée.", libre: true, destinationId: "7" },
    "207": { id: "207", description: "Une trappe dissimulée sous un tapis poussiéreux.", libre: false, destinationId: "12" },
    "208": { id: "208", description: "Une sortie dérobée donnant sur la taverne.", libre: true, destinationId: "1" },
  
  },

  pnj: {
    "PNJ1": pnj("PNJ1", "Vieux Torïn", 60, 30, 80, 70, 40, 20, 500, 200, ESPECE_GNOME, "7", ["106"]),
    "PNJ2": pnj("PNJ2", "Séraphine", 90, 65, 55, 85, 70, 45, 300, 80, ESPECE_ELFE, "5", []),
  },

  monstres: {
    "M1": monstre("M1", "Araignée des cryptes", 40, 50, 10, 5, 75, 35, 120, 0, TYPE_MONSTRE_ARAIGNEE, "Une araignée de la taille d'un chien, aux crochets luisants de venin.", true, "4", []),
    "M2": monstre("M2", "Zombie errant", 60, 90, 5, 0, 20, 60, 80, 10, TYPE_MONSTRE_ZOMBIE, "Un mort-vivant qui titube, attiré par l'odeur des vivants.", true, "3", ["104"]),
    "M3": monstre("M3", "Squelette gardien", 50, 100, 0, 0, 55, 50, 100, 25, TYPE_MONSTRE_SQUELETTE, "Un squelette animé par une ancienne magie, fidèle gardien du temple.", false, "5", ["105"]),
  },

  consequences: {
    "C1": { id: "C1", description: "Vous ramassez l'épée qui étincelle dans la lumière.", effets: [effetTransfertObjet("101")] },
    "C2": { id: "C2", description: "L'épée est trop lourde, vous vous blessez en tentant de la soulever.", effets: [effetVariationPointsVie(-5)] },
    "C3": { id: "C3", description: "Vous trouvez 50 pièces d'or dans le coffre.", effets: [effetVariationOr(50)] },
    "C4": { id: "C4", description: "Le coffre est piégé, un nuage de poison vous enveloppe.", effets: [effetVariationPointsVie(-20)] },
    "C5": { id: "C5", description: "Vous méditez et gagnez en sagesse.", effets: [effetGainExperience(100)] },
    "C6": { id: "C6", description: "Rien ne se passe. Le silence règne.", effets: [effetRien()] },
    "C7": { id: "C7", description: "La porte secrète s'ouvre dans un grondement sourd.", effets: [effetPassage("207", true)] },
    "C8": { id: "C8", description: "Votre manque d'adresse attire un zombie des profondeurs !", effets: [effetApparitionEtre("M2", "7")] },
  },

  actions: {
    "A1": { id: "A1", declencheurs: ["ramasser l'épée", "prendre l'épée"], conditionId: "COND3", succesId: "C1", echecId: "C2" },
    "A2": { id: "A2", declencheurs: ["méditer", "se recueillir"], conditionId: "COND1", succesId: "C5", echecId: "C6" },
    "A3": { id: "A3", declencheurs: ["ouvrir le coffre", "fouiller le coffre"], conditionId: "COND6", succesId: "C3", echecId: "C4" },
    "A4": { id: "A4", declencheurs: ["ouvrir la porte secrète"], conditionId: "COND10", succesId: "C7", echecId: "C6" },
    "A5": { id: "A5", declencheurs: ["inspecter l'autel", "toucher l'autel"], conditionId: "COND4", succesId: "C5", echecId: "C8" },
  },
};

/// RESOLUTIONS GRAPHQL ///
const API_TYPE_MONSTRE_ARAIGNEE="ARAIGNEE";
const API_TYPE_MONSTRE_ZOMBIE="ZOMBIE";
const API_TYPE_MONSTRE_SQUELETTE="SQUELETTE";
const API_ESPECE_HUMAIN="HUMAIN";
const API_ESPECE_ELFE="ELFE";
const API_ESPECE_ORC="ORC";
const API_ESPECE_GNOME="GNOME";
const API_CARACTERISTIQUE_COURAGE="COURAGE";
const API_CARACTERISTIQUE_INTELLIGENCE="INTELLIGENCE";
const API_CARACTERISTIQUE_CHARISME="CHARISME";
const API_CARACTERISTIQUE_ADRESSE="ADRESSE";
const API_CARACTERISTIQUE_PUISSANCE="PUISSANCE";
const apiObjets=(d,o)=>o.map(i=>apiObjetId(d,i));
const apiObjetId=(d,i)=>apiObjet(d,dbObjet(d,i));
const apiObjet=(d,o)=>(o??(o._t==="Arme"?apiArme(d,o):o._t==="Armure"?apiArmure(d,o):o._t==="ObjetQuete"?apiObjetQuete(d,o):null));
const apiArme=(d,a)=>(a??{id:a.id,nom:a.nom,minimum:a.minimum,maximum:a.maximum});
const apiArmure=(d,a)=>(a??{id:a.id,nom:a.nom,protection:a.protection});
const apiObjetQuete=(d,o)=>(o??{id:o.id,nom:o.nom,description:o.description});
const apiMonstres=(d,m)=>m.map(i=>apiMonstreId(d,i));
const apiMonstreId=(d,i)=>apiMonstre(d,dbMonstre(d,i));
const apiMonstre=(d,m)=>(m??{id:m.id,nom:m.nom,vie:m.vie,courage:m.courage,intelligence:m.intelligence,charisme:m.charisme,adresse:m.adresse,puissance:m.puissance,experience:m.experience,or:m.or,inventaire:apiObjets(d,m.inventaire),type:apiTypeMonstre(d,m.type),description:m.description,initiative:m.initiative,lieu:apiLieuId(d,m.lieu)});
const apiJoueur=(d,j)=>(j??{id:j.id,nom:j.nom,vie:j.vie,courage:j.courage,intelligence:j.intelligence,charisme:j.charisme,adresse:j.adresse,puissance:j.puissance,experience:j.experience,or:j.or,inventaire:apiObjets(d,j.inventaire),espece:apiEspece(d,j.espece),lieu:apiLieuId(d,j.lieu)});
const apiPnjs=(d,p)=>p.map(i=>apiPnjId(d,i));
const apiPnjId=(d,i)=>apiPnj(d,dbPnj(d,i));
const apiPnj=(d,p)=>(p??{id:p.id,nom:p.nom,vie:p.vie,courage:p.courage,intelligence:p.intelligence,charisme:p.charisme,adresse:p.adresse,puissance:p.puissance,experience:p.experience,or:p.or,inventaire:apiObjets(d,p.inventaire),espece:apiEspece(d,p.espece),lieu:apiLieuId(d,p.lieu)});
const apiLieux=(d,l)=>l.map(i=>apiLieuId(d,i));
const apiLieuId=(d,i)=>apiLieu(d,dbLieu(d,i));
const apiLieu=(d,l)=>(l??{id:l.id,nom:l.nom,description:l.description,passages:apiPassages(d,l.passages),actions:apiActions(d,l.actions),personnages:apiPersonnages(d,l.personnages),monstres:apiMonstres(d,l.monstres)});
const apiPassages=(d,p)=>p.map(i=>apiPassageId(d,i));
const apiPassageId=(d,i)=>apiPassage(d,dbPassage(d,i));
const apiPassage=(d,p)=>(p??{id:p.id,description:p.description,libre:p.libre,destination:apiLieuId(d,p.destination)});
const apiActions=(d,a)=>a.map(i=>apiActionId(d,i));
const apiActionId=(d,i)=>apiAction(d,dbAction(d,i));
const apiAction=(d,a)=>(a??{id:a.id,declencheurs:a.declencheurs,condition:apiCondition(d,a.condition),succes:apiConsequence(d,a.succes),echec:apiConsequence(d,a.echec)});
const apiTypeMonstre=(d,t)=>(t===TYPE_MONSTRE_ARAIGNEE?API_TYPE_MONSTRE_ARAIGNEE:t===TYPE_MONSTRE_ZOMBIE?API_TYPE_MONSTRE_ZOMBIE:t===TYPE_MONSTRE_SQUELETTE?API_TYPE_MONSTRE_SQUELETTE:null);
const apiEspece=(d,e)=>(e===ESPECE_HUMAIN?API_ESPECE_HUMAIN:e===ESPECE_ELFE?API_ESPECE_ELFE:e===ESPECE_ORC?API_ESPECE_ORC:e===ESPECE_GNOME?API_ESPECE_GNOME:null);
const apiCaracteristique=(d,c)=>(c===CARACTERISTIQUE_COURAGE?API_CARACTERISTIQUE_COURAGE:c===CARACTERISTIQUE_INTELLIGENCE?API_CARACTERISTIQUE_INTELLIGENCE:c===CARACTERISTIQUE_CHARISME?API_CARACTERISTIQUE_CHARISME:c===CARACTERISTIQUE_ADRESSE?API_CARACTERISTIQUE_ADRESSE:c===CARACTERISTIQUE_PUISSANCE?API_CARACTERISTIQUE_PUISSANCE:null);
const apiConsequences=(d,c)=>c.map(i=>apiConsequenceId(d,i));
const apiConsequenceId=(d,i)=>apiConsequence(d,dbConsequence(d,i));
const apiConsequence=(d,c)=>(c??{id:c.id,description:c.description,effets:apiEffets(d,c.effets)});
const apiCondition=(d,c)=>(c??(c._t==="ConditionReussiteAssuree"?{_:false}:c._t==="ConditionEchecAssure"?{_:false}:c._t==="ConditionTestCaracteristique"?{caracteristique:apiCaracteristique(d,c.caracteristique),bonus:c.bonus}:c._t==="ConditionPossessionObjetQuete"?{objet:apiObjet(d,c.objet)}:c._t==="ConditionPossessionOr"?{minimum:c.minimum}:c._t==="ConditionNiveauCaracteristique"?{caracteristique:apiCaracteristique(d,c.caracteristique),minimum:c.minimum}:c._t==="ConditionEspece"?{espece:apiEspece(d,c.espece)}:c._t==="ConditionPresencePersonnage"?{personnage:apiPnjId(d,c.personnage)}:c._t==="ConditionConjonction"?{gauche:apiCondition(d,c.gauche),droite:apiCondition(d,c.droite)}:c._t==="ConditionDisjonction"?{gauche:apiCondition(d,c.gauche),droite:apiCondition(d,c.droite)}:null)); 
const apiEtreVivantId=(d,i)=>(dbMonstre(d,i)?apiMonstreId(d,i):dbPnj(d,i)?apiPnjId(d,i):dbJoueur(d).id===i?apiJoueur(d,dbJoueur(d)):null);
const apiPersonnages=(d,m)=>m.map(i=>apiPersonnageId(d,i));
const apiPersonnageId=(d,i)=>(dbPnj(d,i)?apiPnjId(d,i):dbJoueur(d).id===i?apiJoueur(d,dbJoueur(d)):null);
const apiEffets=(d,e)=>e.map(i=>apiEffet(d,i));
const apiEffet=(d,e)=>(e??(e._t==="EffetRien"?{_:false}:e._t==="EffetTransfertObjet"?{objet:apiObjetId(d,e.objet)}:e._t==="EffetRetraitObjet"?{objet:apiObjetId(d,e.objet)}:e._t==="EffetVariationOr"?{montant:e.montant}:e._t==="EffetVariationPointsVie"?{montant:e.montant}:e._t==="EffetGainExperience"?{montant:e.montant}:e._t==="EffetPassage"?{passage:apiPassageId(d,e.passage),ouvert:e.ouvert}:e._t==="EffetApparitionEtre"?{etre:apiEtreVivantId(d,e.etre),lieu:apiLieuId(d,e.lieu)}:e._t==="EffetDeplacementEtre"?{etre:apiEtreVivantId(d,e.etre),lieu:apiLieuId(d,e.lieu)}:null));
 
/// SERVEUR ///
//const DB = db();
const DB = _DB;
// TODO fill db

function simulerCondition(id) {
  const c = db.conditions[id];
  switch (c._t) {
    case 'ConditionReussiteAssuree': return true;
    case 'ConditionEchecAssure': return false;
    case 'ConditionTestCaracteristique': return db.joueur[c.caracteristique.toLowerCase()] + (c.bonus ?? 0) >= Math.floor(Math.random() * 100);
    case 'ConditionPossessionObjetQuete': return db.joueur.inventaireIds.includes(c.objetId);
    case 'ConditionPossessionOr': return db.joueur.or >= c.minimum;
    case 'ConditionNiveauCaracteristique': return db.joueur[c.caracteristique.toLowerCase()] >= c.minimum;
    case 'ConditionEspece': return db.joueur.espece === c.espece;
    case 'ConditionPresencePersonnage': return db.lieux[db.joueur.lieuId].personnagesIds.includes(c.personnageId);
    case 'ConditionConjonction': return evaluerCondition(c.gaucheId) && evaluerCondition(c.droiteId);
    case 'ConditionDisjonction': return evaluerCondition(c.gaucheId) || evaluerCondition(c.droiteId);
    default: return false;
  }
}

function simulerEffets(effets) {
  for (const e of effets) {
    switch (e._t) {
      case 'EffetRien': break;
      case 'EffetTransfertObjet': if (!db.joueur.inventaireIds.includes(e.objetId)) db.joueur.inventaireIds.push(e.objetId); break;
      case 'EffetRetraitObjet': db.joueur.inventaireIds = db.joueur.inventaireIds.filter(id => id !== e.objetId); break;
      case 'EffetVariationOr': db.joueur.or = Math.max(0, db.joueur.or + e.montant); break;
      case 'EffetVariationPointsVie': db.joueur.vie = Math.max(0, db.joueur.vie + e.montant); break;
      case 'EffetGainExperience': db.joueur.experience += e.montant; break;
      case 'EffetPassage': db.passages[e.passageId].libre = e.ouvert; break;
      case 'EffetApparitionEtre':
      case 'EffetDeplacementEtre': {
        if (e.__resolveType === 'EffetDeplacementEtre') {
          for (const lieu of Object.values(db.lieux)) {
            lieu.monstresIds = lieu.monstresIds.filter(id => id !== e.etreId);
            lieu.personnagesIds = lieu.personnagesIds.filter(id => id !== e.etreId);
          }
        }
        const lieu = db.lieux[e.lieuId];
        if (db.monstres[e.etreId]) { if (!lieu.monstresIds.includes(e.etreId)) lieu.monstresIds.push(e.etreId); db.monstres[e.etreId].lieuId = e.lieuId; }
        else if (db.pnj[e.etreId]) { if (!lieu.personnagesIds.includes(e.etreId)) lieu.personnagesIds.push(e.etreId); db.pnj[e.etreId].lieuId = e.lieuId; }
        break;
      }
    }
  }
}

function simulerCombat(adversaireId) {
  const adv = db.monstres[adversaireId] ?? db.pnj[adversaireId];
  const attJoueur = db.joueur.puissance + Math.floor(Math.random() * 20);
  const attAdversaire = adv.puissance + Math.floor(Math.random() * 20);

  if (attJoueur >= attAdversaire) {
    adv.vie = 0;
    const lieu = db.lieux[db.joueur.lieuId];
    lieu.monstresIds = lieu.monstresIds.filter(id => id !== adversaireId);
    lieu.personnagesIds = lieu.personnagesIds.filter(id => id !== adversaireId);
    db.joueur.experience += adv.experience;
    db.joueur.or += adv.or;
    return { victoire: true, xpGain: adv.experience, orGain: adv.or, description: `Vous triomphez de ${adv.nom} ! Vous gagnez ${adv.experience} XP et ${adv.or} pièces d'or.` };
  } else {
    const degats = Math.max(1, attAdversaire - db.joueur.puissance);
    db.joueur.vie = Math.max(0, db.joueur.vie - degats);
    return { victoire: false, xpGain: null, orGain: null, description: `${adv.nom} vous repousse et vous inflige ${degats} points de dégâts.` };
  }
}

express().all('/graphql',createHandler({schema,rootValue:{
  joueur:()=>apiJoueur(DB,dbJoueur(DB)),
  monstre:r=>apiMonstre(DB,dbMonstre(DB,r.id)),
  pnj:r=>apiPnj(DB,dbPnj(DB,r.id)),
  lieu:r=>apiLieu(DB,dbLieu(DB,r.id)),
  objet:r=>apiObjet(DB,dbObjet(DB,r.id)),
  lieux:()=>apiLieux(DB,dbLieux(DB)),
  objets:()=>apiObjets(DB,dbObjets(DB)),
  deplacer:r=>{
    const joueur = dbJoueur(DB);
    const lieu = dbLieu(DB,joueur.lieu);
    if (!lieu.passages.includes(r.id)) throw new Error(`Le passage "${id}" n'existe pas dans ce lieu.`);
    const passage = dbPassage(DB,r.id);
    if (!passage.libre) throw new Error(`Le passage "${id}" est bloqué.`);
    joueur.lieu = passage.destination;
    return apiLieu(DB,dbLieu(DB,joueur.lieu))
  },
  executer: ({ declencheur }) => {
    // TODO A FAIRE
    const lieu = db.lieux[db.joueur.lieuId];
    const norm = declencheur.trim().toLowerCase();
    const actionId = lieu.actionsIds.find(id => db.actions[id].declencheurs.some(d => d.toLowerCase() === norm));
    if (!actionId) throw new Error(`Aucune action ne correspond au déclencheur "${declencheur}" dans ce lieu.`);
    const action = db.actions[actionId];
    const succes = simulerCondition(action.conditionId);
    simulerEffets(db.consequences[succes ? action.succesId : action.echecId].effets);
    return resoudreJoueur();
  },

  combattre: ({ ennemi }) => {
    // TODO A FAIRE
    const lieu = db.lieux[db.joueur.lieuId];
    if (!lieu.monstresIds.includes(ennemi) && !lieu.personnagesIds.includes(ennemi))
      throw new Error(`Aucun ennemi avec l'id "${ennemi}" n'est présent dans ce lieu.`);
    const { victoire, description, xpGain, orGain } = simulerCombat(ennemi);
    return { victoire, description, experience: xpGain, or: orGain, joueur: resoudreJoueur(), adversaire: resoudreEtre(ennemi) };
  },
}})).listen(8000, () => console.log('Serveur sur http://localhost:8000/graphql'));
