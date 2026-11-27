# THE GRINCH FILES
## Cahier des charges produit, UX/UI et technique

**Version :** 1.0  
**Projet :** Secret Santa familial 2026  
**Type :** Expérience web interactive / mini-jeu narratif  
**Langue :** Français  
**Priorité :** Expérience utilisateur, direction artistique, animations et qualité d'exécution.

---

# 1. Vision du produit

## 1.1 Concept

THE GRINCH FILES est une mini-aventure interactive de Noël.

Le visiteur reçoit un lien privé lui permettant d'infiltrer le repaire du Grinch afin de découvrir les cadeaux que celui-ci convoite secrètement.

Le Grinch est le personnage central de l'expérience. Il accompagne le visiteur, commente ses actions, tente de le décourager, se moque de ses erreurs et réagit à ses réussites.

L'objectif final est de découvrir une liste de cadeaux, de sélectionner un ou plusieurs objets et de les réserver afin d'éviter les doublons entre les membres de la famille.

## 1.2 Promesse

Le visiteur doit se dire :

« C'est complètement débile... mais c'est génial. »

L'expérience doit être suffisamment soignée pour ressembler à un petit jeu indépendant, et non à un site généré automatiquement par une IA.

## 1.3 Principes non négociables

1. Une direction artistique homogène et reconnaissable.
2. Un personnage expressif et vivant.
3. Une narration présente, mais jamais trop longue.
4. Des mini-jeux courts, intuitifs et amusants.
5. Une révélation spectaculaire de chaque cadeau.
6. Une expérience mobile irréprochable.
7. Une navigation fluide et sans frustration.
8. Une réservation fiable, sans doublons.
9. Une gestion de la confidentialité permettant de préserver la surprise.
10. Une qualité visuelle prioritaire sur la quantité de fonctionnalités.

## 1.4 Durée cible

- Introduction : 30 à 45 secondes.
- Infiltration : 30 à 60 secondes.
- Exploration : 30 secondes.
- Chaque cadeau : 20 à 40 secondes.
- Sélection et réservation : 30 à 60 secondes.

Durée cible totale : 3 à 5 minutes pour une première découverte de cinq cadeaux.

Le visiteur doit pouvoir accélérer ou passer les dialogues et ne jamais être bloqué.

---

# 2. Direction artistique définitive

## 2.1 Univers visuel

L'univers est celui d'un film de Noël à l'esthétique cinématographique sombre.

Références d'ambiance :
- Le film Le Grinch pour le personnage et son humour.
- Les films de cambriolage pour les mécanismes d'infiltration.
- Les jeux narratifs indépendants pour les transitions et la mise en scène.
- Les interfaces de jeux vidéo premium pour l'inventaire et les interactions.

Il ne faut pas reproduire une interface de jeu vidéo générique.

L'expérience doit avoir sa propre identité graphique.

## 2.2 Palette de couleurs

| Élément | Couleur |
|---|---|
| Background principal | #0B100D |
| Background secondaire | #141C16 |
| Vert Grinch | #9CCB43 |
| Vert profond | #263F29 |
| Vert lumineux | #B9E66A |
| Rouge Noël | #A83335 |
| Or doux | #C9A96E |
| Texte principal | #F2F0E8 |
| Texte secondaire | #A8ADA3 |
| Danger | #C84B45 |

Les couleurs lumineuses doivent être utilisées avec parcimonie.

Éviter :
- Les dégradés multicolores.
- Les effets néon excessifs.
- Les fonds entièrement verts.
- Les couleurs saturées sur toutes les surfaces.
- Les effets de verre et de transparence utilisés partout.

## 2.3 Typographie

Prévoir deux familles typographiques :

**Titres :**
Une typographie éditoriale avec du caractère. Par exemple : Cormorant Garamond ou une alternative similaire.

**Interface :**
Une typographie moderne et très lisible. Par exemple : Inter ou Geist.

Les titres narratifs peuvent être élégants et cinématographiques. Les informations fonctionnelles doivent rester très lisibles.

## 2.4 Textures et environnement

Utiliser subtilement :
- Grain cinématographique.
- Neige animée.
- Brouillard.
- Ombres profondes.
- Éclairage volumétrique simulé.
- Reflets sur les objets.
- Lumières de Noël éloignées.
- Particules lumineuses.

Ne pas utiliser tous ces effets simultanément.

Chaque scène doit avoir son propre éclairage et sa propre atmosphère.

## 2.5 Le personnage du Grinch

Le Grinch doit être un véritable personnage, pas une illustration décorative placée dans un coin.

Il doit disposer de plusieurs expressions et poses réutilisables :

| État | Expression |
|---|---|
| Idle | Sourire malicieux |
| Welcome | Sourire sarcastique |
| Suspicious | Regard méfiant |
| Angry | Énervement exagéré |
| Laughing | Rire moqueur |
| Surprised | Yeux grands ouverts |
| Disappointed | Déception théâtrale |
| Thinking | Réflexion |
| Victory | Satisfaction arrogante |
| Defeated | Résignation |

Prévoir des animations distinctes pour les différentes situations.

Le personnage peut :
- Entrer dans le cadre.
- Regarder le visiteur.
- Pointer un élément.
- Croiser les bras.
- Se cacher.
- Réagir aux erreurs.
- Rire.
- Se déplacer d'une zone à une autre.
- Interrompre ponctuellement l'aventure.

**Important :** ne pas générer le personnage différemment à chaque écran. Constituer un véritable asset pack cohérent, avec les mêmes proportions, les mêmes caractéristiques et la même identité visuelle.

Pour les assets, privilégier des illustrations originales ou des assets dont les droits sont adaptés à l'utilisation prévue. Le projet est personnel et familial.

---

# 3. Structure narrative

L'histoire est divisée en six chapitres.

1. The Invitation
2. Security Breach
3. The Secret Lair
4. The Gift Trials
5. The Loot Selection
6. The Escape

Chaque chapitre doit avoir une transition narrative et une mise en scène distincte.

La progression globale doit être visible, mais discrète.

Exemple :

`01 ━━━ 02 ━━━ 03 ━━━ 04 ━━━ 05 ━━━ 06`

Le visiteur peut retrouver les cadeaux déjà découverts à tout moment.

---

# 4. Storyboard détaillé

## CHAPITRE 01 — THE INVITATION

### Écran 01 : Introduction cinématographique

**Objectif :** plonger immédiatement le visiteur dans l'univers.

Décor :
- Montagne enneigée.
- Nuit.
- Repère du Grinch visible au loin.
- Fenêtres éclairées en vert.
- Neige animée.
- Musique de Noël détournée ou ambiance orchestrale originale.

La caméra effectue un travelling lent vers le repaire.

Apparition progressive du titre :

THE GRINCH FILES

Sous-titre :

CONFIDENTIAL CHRISTMAS OPERATION

Une notification apparaît :

`CLASSIFIED DOCUMENT · 2026`

Puis le Grinch apparaît.

Dialogue :

« Oh non... Encore des visiteurs. »

« Vous n'avez vraiment rien de mieux à faire à Noël ? »

Il regarde le visiteur.

« Bon. Puisque vous êtes là, autant vous expliquer pourquoi vous n'êtes PAS les bienvenus. »

Bouton principal :

**DÉMARRER L'OPÉRATION**

Interactions :
- Le bouton déclenche la transition.
- Possibilité de désactiver le son.
- Possibilité de passer l'introduction.
- Animation d'entrée du Grinch.

### Écran 02 : Le briefing

Le décor se transforme en bureau de surveillance du Grinch.

Le personnage se trouve devant un écran affichant plusieurs dossiers confidentiels.

Dialogue :

« Il semblerait que certaines personnes cherchent à découvrir mes envies de cadeaux. »

« C'est évidemment une atteinte scandaleuse à ma vie privée. »

« Et je vais vous empêcher de découvrir quoi que ce soit. »

Une alerte apparaît :

`SECURITY SYSTEM ACTIVATED`

Le Grinch sourit :

« Bonne chance. Vous allez en avoir besoin. »

Bouton :

**ACCÉDER AU SYSTÈME**

---

## CHAPITRE 02 — SECURITY BREACH

### Écran 03 : Mini-jeu d'infiltration

**Objectif :** accéder au repaire.

Créer un mini-jeu de mémoire et de logique.

Mécanique proposée :

Une séquence de symboles apparaît pendant quelques secondes sur un écran de contrôle.

Exemple :
- Sapin.
- Cadeau.
- Flocon.
- Étoile.

Les symboles disparaissent.

Le visiteur doit reproduire la séquence dans le bon ordre.

Difficulté :
- 4 symboles pour le premier niveau.
- 5 symboles pour le second si nécessaire.

Ne pas multiplier les niveaux. Une seule réussite doit suffire pour accéder à la suite.

Réactions du Grinch :

En cas d'erreur :

« HA ! Je savais que vous n'étiez pas très doués. »

Deuxième erreur :

« Même mon système de sécurité commence à avoir pitié de vous. »

En cas de réussite :

Le Grinch regarde l'écran.

« Attendez... QUOI ? »

« Ce système était censé être infaillible. »

« Je vais devoir revoir le contrat de mon informaticien. »

Animation :
- Écran qui se fissure visuellement.
- Voyants rouges.
- Porte qui s'ouvre.
- Transition vers le repaire.

Prévoir un bouton d'aide permettant de simplifier l'épreuve après plusieurs tentatives.

---

## CHAPITRE 03 — THE SECRET LAIR

### Écran 04 : Entrée dans le repaire

Le visiteur arrive dans une grande pièce souterraine.

Décor :
- Atelier du Grinch.
- Machines étranges.
- Étagères.
- Cadeaux.
- Lumières vertes et rouges.
- Fenêtre donnant sur la montagne enneigée.

Le Grinch apparaît à l'écran.

Dialogue :

« Bienvenue dans mon humble demeure. »

« Ne touchez à rien. Ne regardez rien. Et surtout, ne respirez pas trop fort. »

Une caméra montre plusieurs coffres disposés dans la pièce.

Sur chaque coffre apparaît une identification :

`CLASSIFIED OBJECT 001`

`CLASSIFIED OBJECT 002`

`CLASSIFIED OBJECT 003`

Et ainsi de suite.

Le nombre de coffres correspond au nombre réel de cadeaux configurés.

Le Grinch intervient :

« Vous ne pensez quand même pas que je vais vous donner la combinaison ? »

« Chaque coffre possède son propre système de protection. »

« Amusez-vous bien. Moi, je vais prendre un chocolat chaud. »

### Écran 05 : Inventaire de mission

Créer une interface d'inventaire accessible depuis toute l'aventure.

L'inventaire contient :
- Nombre de cadeaux découverts.
- Nombre de cadeaux restant à découvrir.
- Objets déjà révélés.
- Progression de l'aventure.

Exemple :

`DOSSIERS DÉCLASSIFIÉS : 2 / 5`

Les objets découverts sont consultables.

Les objets non découverts affichent une silhouette ou un dossier verrouillé.

Un clic sur un objet découvert permet de retrouver sa fiche complète.

Le visiteur peut également quitter l'inventaire et reprendre l'aventure.

---

# 5. CHAPITRE 04 — THE GIFT TRIALS

C'est le cœur du produit.

Chaque cadeau doit posséder :
- Un mini-jeu globalement court.
- Une mécanique spécifique.
- Une petite introduction narrative.
- Une réaction du Grinch.
- Une révélation visuelle.
- Une fiche cadeau.

Le visiteur ne doit pas nécessairement connaître le cadeau avant d'avoir terminé son défi.

## 5.1 Les familles de mini-jeux

Prévoir une architecture permettant d'ajouter plusieurs types de défis.

### TYPE A — Code Breaker

Le visiteur doit trouver un code à partir d'indices.

Exemple :

Le Grinch :

« Ce cadeau est protégé par un code à trois chiffres. »

Trois indices apparaissent.

« Le premier chiffre est le nombre de lettres dans GRINCH. »

« Le deuxième chiffre est le nombre de rennes célèbres que je tolère. »

« Le dernier chiffre est le nombre de fois où j'ai regretté Noël cette année. »

Le code doit être déterminé par les données configurées et non inventé arbitrairement.

Interface :
- Trois cases.
- Clavier numérique.
- Bouton de validation.
- Indices disponibles.

Prévoir une possibilité de révéler un indice supplémentaire.

### TYPE B — Object Detective

Le cadeau est dissimulé derrière une silhouette.

Le visiteur peut :
- Examiner l'objet.
- Faire tourner une représentation 2D ou 3D légère.
- Débloquer des indices.
- Choisir une réponse parmi plusieurs propositions.

Le système doit rester accessible sur mobile.

Ne pas imposer de 3D lourde.

### TYPE C — Memory Heist

Un jeu de mémoire.

Plusieurs objets apparaissent puis disparaissent.

Le visiteur doit retrouver les bonnes associations.

Mécanique :
- 4 à 8 cartes.
- Retournement animé.
- Détection des paires.
- Animation de réussite.

### TYPE D — Laser Escape

Mini-jeu d'infiltration.

Le visiteur doit déplacer un personnage sur une grille pour atteindre un objet sans toucher les obstacles.

Contrôles :
- Flèches sur ordinateur.
- Boutons directionnels sur mobile.
- Éventuellement glissement tactile.

Le parcours doit être court.

Prévoir des niveaux faciles et une possibilité de passer après plusieurs échecs.

### TYPE E — The Riddle

Une énigme humoristique.

Le joueur doit trouver la bonne réponse à partir d'une description absurde.

Prévoir :
- Texte de l'énigme.
- Trois propositions.
- Une bonne réponse.
- Des indices.
- Des réactions du Grinch.

## 5.2 Organisation des défis

Le parcours hybride fonctionne ainsi :

- Une épreuve commune d'infiltration au début.
- Une salle de coffres avec un défi spécifique par cadeau.
- Une mécanique différente pour chaque cadeau lorsque cela est possible.

Le système doit accepter que plusieurs cadeaux utilisent le même type de mini-jeu si nécessaire.

Ne pas forcer une mécanique différente si cela détériore la qualité.

## 5.3 Structure d'un défi

Chaque défi suit cette séquence :

1. Le joueur sélectionne un coffre.
2. Une courte animation d'ouverture se lance.
3. Le Grinch présente le défi.
4. Le joueur effectue l'épreuve.
5. Le système vérifie le résultat.
6. Le Grinch réagit.
7. Le coffre s'ouvre.
8. Le cadeau est révélé.
9. Le cadeau rejoint l'inventaire.

Durée cible : 20 à 40 secondes.

En cas d'échec :
- Ne pas réinitialiser toute l'aventure.
- Ne pas pénaliser le joueur.
- Donner un indice.
- Autoriser plusieurs tentatives.
- Proposer un passage assisté après plusieurs erreurs.

La découverte des cadeaux ne doit jamais devenir frustrante.

---

# 6. CHAPITRE 05 — THE REVEAL

## Écran 06 : Révélation individuelle

Chaque cadeau doit avoir sa propre scène de révélation.

La scène commence par une animation du coffre.

Le couvercle s'ouvre.

Une lumière éclaire l'objet.

L'image du produit apparaît.

Le Grinch intervient.

Exemple :

« Non... NON... »

« Ce n'est absolument pas ce que vous croyez. »

« C'est simplement un objet que je trouve... légèrement intéressant. »

La fiche apparaît :

- Image du produit.
- Nom.
- Description humoristique.
- Prix indicatif.
- Lien marchand éventuel.
- Niveau de priorité.
- Bouton d'ajout à la sélection.

### Exemple de fiche

DOSSIER DÉCLASSIFIÉ Nº 003

**LE PLAISIR AUDITIF INTERDIT**

« Je prétends ne pas aimer la musique. C'est faux. Mais je refuse de l'admettre publiquement. »

Budget indicatif : 150 €

Priorité : TRÈS CONVOITÉ

Boutons :

- AJOUTER À MON BUTIN
- RETOUR À L'EXPLORATION

Les informations affichées doivent être administrables.

Aucun prix, lien ou produit ne doit être codé en dur dans les composants.

## Écran 07 : Inventaire final

Le visiteur retrouve tous les cadeaux découverts.

Présentation sous forme de cartes premium.

Chaque carte contient :
- Image.
- Nom.
- Prix.
- Description.
- Statut de disponibilité.
- Bouton de sélection.

Les cadeaux doivent pouvoir être consultés même après avoir terminé l'aventure.

Le visiteur peut sélectionner plusieurs cadeaux.

Prévoir une distinction visuelle entre :
- Disponible.
- Sélectionné par le visiteur.
- Déjà réservé par quelqu'un d'autre.

Attention : ne jamais afficher l'identité de la personne ayant réservé un cadeau.

---

# 7. CHAPITRE 06 — THE LOOT SELECTION

## Écran 08 : Validation du butin

Le visiteur arrive devant le Grinch.

Dialogue :

« Alors comme ça, vous avez décidé de faire vos courses dans MON inventaire ? »

« Je suppose que je ne peux pas vous en empêcher. »

Le visiteur retrouve les cadeaux sélectionnés.

Il peut :
- Retirer un cadeau.
- Modifier sa sélection.
- Consulter les liens marchands.
- Confirmer sa réservation.

Avant validation :

Demander un pseudonyme facultatif pour identifier la réservation dans les données internes.

Ne pas demander de création de compte.

## Écran 09 : Confirmation

Lors de la confirmation :

- Vérifier que les cadeaux sont encore disponibles.
- Réserver les cadeaux sélectionnés de façon atomique.
- Refuser les réservations déjà prises.
- Mettre à jour les disponibilités.

La confirmation doit être explicite.

Message final :

« C'est donc officiel ? Vous allez réellement acheter mes cadeaux ? »

Le Grinch regarde le visiteur.

« Je dois reconnaître que vous avez un minimum de goût. »

« Mais ne prenez pas l'habitude de me faire plaisir. »

Animation finale :
- Le Grinch croise les bras.
- La salle s'assombrit.
- Les cadeaux sélectionnés apparaissent.
- Le dossier passe au statut CONFIDENTIAL / RESERVED.

## Écran 10 : Transmission

Proposer plusieurs actions :

**WHATSAPP**

Générer un message prérempli contenant le récapitulatif des cadeaux sélectionnés et leurs liens.

**EMAIL**

Générer un email prérempli contenant le récapitulatif.

**COPIER LE RÉCAPITULATIF**

Copier le contenu dans le presse-papiers.

**CONSULTER LES LIENS MARCHANDS**

Accéder aux pages des produits.

L'application ne doit pas acheter automatiquement les produits.

L'achat reste effectué par le membre de la famille.

---

# 8. Dialogues et personnalité du Grinch

Le Grinch doit être présent tout au long de l'expérience.

Il ne faut pas avoir uniquement une succession de bulles de dialogue.

Prévoir plusieurs formes d'intervention :

- Dialogues principaux.
- Commentaires contextuels.
- Réactions aux erreurs.
- Réactions aux réussites.
- Interventions surprises.
- Expressions et animations.
- Petites interruptions humoristiques.

## 8.1 Tonalité

Trois registres :

**Sarcasme**

« Vous avez vraiment besoin d'un tutoriel pour ouvrir une porte ? »

**Absurde**

« J'ai interdit les chants de Noël dans cette maison. Même les canards sont au courant. »

**Humour de situation**

« Bravo ! Vous venez de contourner un système de sécurité qui m'a coûté beaucoup trop cher. »

## 8.2 Bibliothèque de réactions

Prévoir au minimum :
- 5 réactions positives.
- 5 réactions négatives.
- 5 réactions sarcastiques.
- 5 réactions de surprise.
- 5 réactions liées à la progression.
- 3 réactions finales.

Les répliques doivent être sélectionnées en fonction de l'événement.

Éviter la répétition immédiate d'une même réplique.

## 8.3 Règles d'écriture

- Phrases courtes.
- Humour naturel.
- Pas de dialogue artificiellement long.
- Pas d'humour enfantin systématique.
- Pas de langage trop soutenu.
- Le Grinch ne doit jamais devenir méchant envers le joueur.
- Les réactions doivent renforcer la personnalité du personnage.

---

# 9. UX et navigation

## 9.1 Navigation globale

L'expérience doit fonctionner comme une application interactive à écrans successifs.

Ne pas construire une page longue avec tous les contenus les uns sous les autres.

Prévoir :
- Transitions de scènes.
- Navigation cohérente.
- Bouton retour lorsque pertinent.
- Accès permanent à l'inventaire.
- Progression.
- Paramètres sonores.

## 9.2 Mobile-first

Le mobile est la plateforme prioritaire.

Exigences :
- Interface adaptée aux petits écrans.
- Boutons suffisamment grands.
- Aucun élément interactif nécessitant une souris.
- Aucun débordement horizontal.
- Textes lisibles.
- Animations fluides.
- Chargement progressif des images.
- Possibilité de jouer sans son.

Sur desktop, l'expérience peut bénéficier d'une présentation plus immersive avec des scènes plus larges.

## 9.3 Accessibilité

Prévoir :
- Contraste suffisant.
- Alternatives aux interactions basées uniquement sur le mouvement.
- Possibilité de réduire les animations.
- Sous-titres ou textes pour les dialogues.
- Indications explicites pour les mini-jeux.
- Possibilité de passer les séquences animées.

---

# 10. Architecture technique

## 10.1 Stack proposée

- Next.js.
- TypeScript.
- Tailwind CSS.
- Framer Motion.
- Supabase.
- Zod pour la validation des données.

Éviter les dépendances inutiles.

Privilégier des composants simples et réutilisables.

## 10.2 Architecture applicative

Séparer clairement :

**Presentation Layer**
- Scènes.
- Animations.
- Personnage.
- Dialogues.
- Mini-jeux.
- Inventaire.

**Game Engine**
- Progression.
- État des défis.
- Vérification des réponses.
- Gestion des récompenses.
- Déblocage des cadeaux.

**Data Layer**
- Liste des cadeaux.
- Configuration des défis.
- Réservations.
- Paramètres de l'aventure.

**Admin Layer**
- Gestion des cadeaux.
- Configuration des mini-jeux.
- Gestion des disponibilités.

Ne pas mélanger les règles métier avec les composants d'interface.

## 10.3 Structure de composants indicative

```text
src/
  app/
    page.tsx
    admin/
    api/

  components/
    character/
      GrinchCharacter.tsx
      GrinchDialogue.tsx
      GrinchReaction.tsx

    scenes/
      IntroScene.tsx
      BriefingScene.tsx
      SecurityScene.tsx
      LairScene.tsx
      RevealScene.tsx
      SelectionScene.tsx
      FinaleScene.tsx

    inventory/
      GiftInventory.tsx
      GiftCard.tsx
      GiftDetail.tsx

    games/
      MemoryGame.tsx
      CodeBreaker.tsx
      ObjectDetective.tsx
      LaserEscape.tsx
      RiddleGame.tsx

    ui/
      ProgressIndicator.tsx
      SoundToggle.tsx
      SceneTransition.tsx

  engine/
    game-state.ts
    progression.ts
    challenges.ts
    reactions.ts

  lib/
    supabase.ts
    validation.ts
    reservations.ts

  types/
    gift.ts
    challenge.ts
    reservation.ts

  data/
    demo-gifts.ts
    dialogue.ts

  styles/
    globals.css
```

Cette structure est indicative. Claude Code doit l'adapter à la version de Next.js retenue.

## 10.4 Modèle de données

### Gift

```typescript
type Gift = {
  id: string;
  reference: string;
  name: string;
  description: string;
  imageUrl: string;
  price?: number;
  currency: string;
  priority: "low" | "medium" | "high";
  productUrl?: string;
  challengeId: string;
  sortOrder: number;
  active: boolean;
};
```

### Challenge

```typescript
type Challenge = {
  id: string;
  type:
    | "memory"
    | "code"
    | "detective"
    | "laser"
    | "riddle";

  title: string;
  introduction: string;
  configuration: Record<string, unknown>;
  hints: string[];
  successMessage: string[];
  failureMessages: string[];
  enabled: boolean;
};
```

### Reservation

```typescript
type Reservation = {
  id: string;
  giftId: string;
  nickname?: string;
  status: "reserved" | "cancelled";
  createdAt: string;
};
```

### Important

La configuration des mini-jeux doit être validée par Zod selon le type de défi.

Ne pas faire confiance à des données arbitraires venant du navigateur.

---

# 11. Réservations et confidentialité

C'est un point métier important.

L'objectif est d'empêcher deux personnes de réserver le même cadeau tout en préservant la surprise pour le destinataire.

Règles :

1. Un cadeau ne peut être réservé que par une seule personne à la fois.
2. La réservation doit être effectuée côté serveur.
3. La disponibilité doit être vérifiée au moment de la confirmation.
4. Les réservations multiples doivent être traitées dans une transaction.
5. Une réservation annulée rend le cadeau disponible.
6. Le destinataire ne doit pas avoir accès aux identités des personnes ayant réservé.
7. L'interface publique ne doit exposer que la disponibilité.
8. L'administration doit également masquer l'identité des acheteurs au destinataire.

**Architecture recommandée :**

Utiliser une fonction serveur ou une fonction SQL transactionnelle pour réserver plusieurs cadeaux simultanément.

En cas de conflit, aucune réservation partielle ne doit être conservée.

Exemple :

Un visiteur sélectionne trois cadeaux. Si le troisième vient d'être réservé par quelqu'un d'autre, l'application doit expliquer le conflit et ne pas réserver silencieusement les deux autres.

La confidentialité doit être appliquée côté serveur, pas simplement en cachant des éléments dans l'interface.

Les réservations ne doivent jamais être accessibles directement via une requête publique Supabase.

---

# 12. Administration

Créer une interface privée simple, sans complexité inutile.

Accès protégé par authentification ou secret administrateur sécurisé côté serveur.

Fonctionnalités :

**Gestion des cadeaux**
- Ajouter.
- Modifier.
- Supprimer.
- Activer / désactiver.
- Définir le prix.
- Ajouter une image.
- Ajouter une URL marchande.
- Définir la priorité.
- Modifier l'ordre d'affichage.

**Gestion des défis**
- Choisir le type de mini-jeu.
- Configurer les réponses.
- Configurer les indices.
- Définir les dialogues.
- Activer ou désactiver le défi.

**Vue des disponibilités**
- Nombre total de cadeaux.
- Nombre disponibles.
- Nombre réservés.
- Nombre de réservations annulées.

Ne pas afficher les identités des personnes ayant réservé dans l'espace administrateur du destinataire.

Prévoir un moyen de corriger manuellement une disponibilité sans exposer l'identité des acheteurs.

---

# 13. Assets et animations

## 13.1 Assets nécessaires

Prévoir un inventaire d'assets avant le développement final :

**Personnage**
- Grinch idle.
- Grinch souriant.
- Grinch surpris.
- Grinch énervé.
- Grinch qui rit.
- Grinch qui réfléchit.
- Grinch déçu.
- Grinch victoire.
- Grinch résigné.

**Décors**
- Montagne enneigée.
- Extérieur du repaire.
- Bureau de surveillance.
- Couloir.
- Salle des coffres.
- Atelier.
- Salle finale.

**Objets**
- Coffres.
- Écrans de surveillance.
- Symboles.
- Cadeaux.
- Effets de lumière.
- Particules.

Les assets doivent être cohérents en style, en éclairage et en proportions.

## 13.2 Animations

Utiliser Framer Motion pour :
- Transitions de scènes.
- Apparitions du personnage.
- Dialogues.
- Ouverture des coffres.
- Révélation des cadeaux.
- Sélection des objets.
- Feedback des mini-jeux.
- Transitions d'inventaire.

Les animations doivent avoir une fonction narrative.

Éviter les animations décoratives sans raison.

## 13.3 Performance

- Optimiser les images.
- Utiliser WebP ou AVIF lorsque possible.
- Charger les assets des scènes à la demande.
- Éviter les vidéos lourdes en arrière-plan.
- Limiter les animations permanentes.
- Respecter prefers-reduced-motion.
- Tester sur un smartphone réel.

Objectif : une navigation fluide et des interactions réactives.

---

# 14. Son et ambiance

Le son est optionnel.

Prévoir :
- Ambiance extérieure de Noël.
- Musique instrumentale originale.
- Sons d'ouverture des coffres.
- Sons de validation.
- Sons d'erreur.
- Sons de déplacement.
- Réactions sonores du Grinch.

Ne pas utiliser de musique commerciale ou de dialogues extraits du film.

Le son doit être désactivé par défaut si les contraintes du navigateur l'imposent.

Prévoir un contrôle permanent du volume et une désactivation globale.

---

# 15. Plan de développement

Le développement doit être effectué en plusieurs phases.

## Phase 1 — Direction artistique et prototype

Objectif : obtenir un résultat visuel convaincant.

Livrables :
- Design system.
- Palette.
- Typographie.
- Personnage.
- Assets principaux.
- Écran d'introduction.
- Écran de briefing.
- Une première scène du repaire.
- Une révélation cadeau.

Critère de validation :

Le rendu doit déjà être suffisamment qualitatif pour donner envie de poursuivre.

Ne pas développer toute la logique métier avant validation visuelle.

## Phase 2 — Moteur narratif

Développer :
- Navigation.
- Gestion des scènes.
- Progression.
- Dialogues.
- Réactions du Grinch.
- Inventaire.
- Sauvegarde de la progression.

## Phase 3 — Mini-jeux

Développer les différentes mécaniques.

Commencer par :
1. Memory.
2. Code Breaker.
3. Riddle.

Ajouter ensuite Object Detective et Laser Escape si leur qualité est satisfaisante.

Chaque mini-jeu doit être autonome, réutilisable et testable.

## Phase 4 — Cadeaux

Créer les fiches cadeaux et leur révélation.

Utiliser des données fictives au début.

Prévoir un système de configuration permettant de remplacer facilement les cadeaux sans modifier les composants.

## Phase 5 — Réservations

Intégrer :
- Supabase.
- Réservation atomique.
- Gestion des conflits.
- Annulation.
- Confidentialité.
- Partage WhatsApp et email.

## Phase 6 — Finition

Tester :
- Mobile.
- Desktop.
- Navigation.
- Transitions.
- Mini-jeux.
- Réservations simultanées.
- Confidentialité.
- Performance.
- Accessibilité.

---

# 16. Critères d'acceptation

Le produit est considéré comme terminé lorsque les points suivants sont validés.

### Expérience

- [ ] L'introduction est immersive.
- [ ] Le Grinch intervient tout au long de l'aventure.
- [ ] Les dialogues sont contextuels.
- [ ] Les scènes possèdent une identité propre.
- [ ] Les mini-jeux fonctionnent.
- [ ] Les cadeaux peuvent être découverts individuellement.
- [ ] L'inventaire reste accessible.
- [ ] Les cadeaux découverts restent consultables après rechargement.
- [ ] Aucun défi ne peut bloquer définitivement le joueur.
- [ ] La sélection de plusieurs cadeaux fonctionne.

### Technique

- [ ] Les données sont séparées de l'interface.
- [ ] Les mini-jeux sont réutilisables.
- [ ] Les erreurs sont gérées.
- [ ] Les réservations sont atomiques.
- [ ] Les doublons sont impossibles.
- [ ] Les droits d'accès sont correctement appliqués.
- [ ] Les identités des acheteurs restent confidentielles.
- [ ] L'administration est protégée.

### Design

- [ ] Direction artistique homogène.
- [ ] Personnage cohérent entre les scènes.
- [ ] Animations fluides.
- [ ] Aucun aspect de template générique.
- [ ] Aucun élément visuel inutile.
- [ ] Aucun débordement mobile.
- [ ] Les images sont optimisées.
- [ ] Le son peut être désactivé.

---

# 17. Consignes de travail pour Claude Code

Ce document constitue la spécification produit.

Ne commence pas par générer toute l'application.

Tu dois travailler comme une équipe composée d'un directeur artistique, d'un game designer, d'un UX designer et d'un développeur frontend senior.

## Règles impératives

1. Ne pas improviser la direction artistique.
2. Ne pas transformer le projet en simple wishlist.
3. Ne pas utiliser des composants génériques sans travail visuel.
4. Ne pas produire une interface enfantine ou caricaturale.
5. Ne pas multiplier les fonctionnalités au détriment de la finition.
6. Ne pas créer des illustrations incohérentes du personnage.
7. Ne pas développer tous les écrans en une seule passe.
8. Ne pas intégrer les données cadeaux directement dans les composants.
9. Ne pas négliger l'expérience mobile.
10. Ne pas sacrifier la fluidité des animations.

## Méthode de travail exigée

Avant de coder :

- Analyser cette spécification.
- Proposer une architecture.
- Identifier les assets nécessaires.
- Définir le design system.
- Définir le storyboard technique.
- Identifier les risques et les dépendances.

Ensuite, avancer par lots.

À chaque lot :
- Développer.
- Tester.
- Vérifier le rendu.
- Corriger.
- Valider avant de poursuivre.

Utiliser des captures d'écran pour vérifier réellement le résultat visuel sur desktop et mobile.

Ne pas déclarer un écran terminé simplement parce que le code compile.

## Première mission

Commencer exclusivement par la Phase 1.

Produire :
- Le design system complet.
- Les assets de référence.
- Le personnage du Grinch et ses expressions.
- L'introduction cinématographique.
- Le briefing.
- Une première scène du repaire.

Utiliser des données fictives.

Ne pas développer Supabase, l'administration ou les réservations à ce stade.

**Le critère principal de réussite de cette première mission est la qualité visuelle.**

Le résultat doit évoquer une véritable expérience interactive de Noël, avec une identité forte, un personnage vivant et une réalisation soignée.

Si le résultat ressemble à un dashboard SaaS, à une landing page générique ou à un template de wishlist, la mission est considérée comme échouée.

---

# 18. Décision produit finale

THE GRINCH FILES n'est pas un projet destiné à devenir une plateforme de jeux.

C'est une expérience personnelle, temporaire et mémorable, construite autour d'un usage très précis : permettre à la famille de découvrir une liste de cadeaux de manière ludique.

La priorité absolue est donc :

1. La personnalité du Grinch.
2. L'immersion cinématographique.
3. Le plaisir des interactions.
4. La qualité de révélation des cadeaux.
5. La simplicité de réservation.

La technologie doit servir ces cinq objectifs.

**THE GRINCH FILES — Because even the Grinch deserves presents.**
