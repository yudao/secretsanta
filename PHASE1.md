# PHASE 1 — état au 2026-11-27

Fait : lot 0 (Next.js 16, tokens, polices), Grinch (10 portraits Bing, remplace le rig SVG), écran 01 intro, écran 02 briefing + alerte, écran 04 repaire (5 coffres, panorama mobile), écran 06 révélation + dossier + butin. Décors Bing : `public/scenes/`. Tests : `npm test` (reducer), `npm run lint`, `node scripts/shoot.mjs` pour les captures. Données fictives : `src/data/demo-gifts.ts`.
Reste (hors phase 1) : mini-jeux, inventaire, persistance, son, Supabase. Limite connue : le repaire contient 5 coffres dessinés, donc 5 cadeaux max dans cette scène.

---

# PHASE 1 — Analyse pré-code (CDC §17)

Source : `CDC.md` v1.0. Remplace le handoff (liste/sac/jauge/3D three.js abandonnés). Cette note = les 6 livrables « avant de coder ». Rien n'est codé tant que tu n'as pas dit go.

## 1. Écarts CDC ↔ handoff, et incohérences internes du CDC

| Sujet | Décision proposée |
|---|---|
| Handoff « aucun son, aucun backend » | Périmé. Son optionnel (§14), Supabase en phase 5. Phase 1 : bouton son présent, aucun fichier audio. |
| Ancien code (`index.html`, `intro.html`, `scene.html`, `src/`, `dist/`, `assets/`, `models/`, `build.mjs`) | Déplacé dans `_legacy/` (pas supprimé). `src/` entre en collision avec `src/app` de Next. |
| `GLOSSARY.md` | À réécrire : Dossier, Butin, Coffre, Épreuve, Révélation, Repaire. Ancien vocabulaire (Sac, Jauge, Malice, Éclipse) mort. |
| §3 liste `05 Loot Selection / 06 The Escape` ; §6 titre `CHAPITRE 05 — THE REVEAL` ; §7 `CHAPITRE 06 — LOOT SELECTION` | Je suis §3. Reveal fait partie du ch. 04 (chaque épreuve finit par sa révélation). Ch. 05 = écrans 07-08 (inventaire final + validation). Ch. 06 = écrans 09-10 (confirmation + transmission). |
| §14 « musique de Noël détournée » vs « pas de musique commerciale » | Ambiance originale uniquement (WebAudio ou boucle libre de droits). Hors phase 1. |
| §11 le destinataire (toi) est aussi l'admin, mais ne doit pas voir les acheteurs | Le pseudonyme est stocké mais jamais exposé par aucune route admin. Phase 5. |
| Supabase = création de compte (tu refuses d'habitude) | À valider avant la phase 5. Gratuit, mais compte requis. |
| Le Grinch est une marque Universal / Dr. Seuss | Usage familial privé OK. `noindex`, pas de partage public. |

## 2. Risque n°1 : l'asset Grinch

Échecs passés : dessin SVG réaliste (ressemblance Jim Carrey), 3D poilu, modèles payants. Cause commune : viser la ressemblance photo. Je ne peux pas générer d'image raster et je n'utilise aucun service payant ou à compte sans ton accord.

**Approche proposée : rig SVG unique, style graphique cinématographique** (grandes formes plates, silhouette forte, liseré vert #9CCB43/#B9E66A, yeux jaune-vert, ombres profondes). Pas de photoréalisme.
- Un seul SVG en calques : corps, tête, bras fixes. Une expression = échange de groupes (sourcils × 6, bouche × 6, yeux × 4) + 5 poses de bras. Les 10 états du §2.5 sortent du même modèle, donc cohérents par construction.
- Animation par transforms (Framer Motion). Zéro raster, quelques ko.
- **Porte de validation (obligatoire)** : une planche des 10 expressions, 390 px et 1440 px. Si tu la rejettes, on s'arrête là. Rien d'autre n'est construit avant.
- Plan B : tu fournis ou génères toi-même une planche d'illustrations, je l'intègre et l'anime (découpage en calques).

## 3. Architecture (suit §10, sous-ensemble phase 1)

Next.js (App Router) + TypeScript + Tailwind + Framer Motion. Pas de Supabase, pas de Zod, pas d'admin, pas d'API.

```
src/app/{layout,page}.tsx          -- layout charge les polices, page = machine à scènes
src/components/character/          -- GrinchRig.tsx (SVG), GrinchDialogue.tsx, expressions.ts
src/components/scenes/             -- IntroScene, BriefingScene, LairScene, RevealScene
src/components/ui/                 -- Button, DossierStamp, ProgressIndicator, SoundToggle, SceneTransition
src/components/inventory/          -- GiftCard (stub)
src/engine/{game-state,reactions}.ts
src/data/{gifts,dialogue}.ts  -- aucune donnée en dur dans les composants
src/types/gift.ts
src/styles/globals.css             -- tokens
```

Règle : `engine/` sans import React. Fichiers < 400 lignes. Scène = composant pur piloté par `game-state`.

## 4. Design system

- Tokens §2.2 en variables CSS + thème Tailwind. Verts lumineux limités aux accents, jamais en aplat.
- Polices : Cormorant Garamond (titres, narration), Inter (UI), via `next/font`. Auto-hébergées au build.
- Composants : DialogueBox (répliques + « passer »), Button primaire/fantôme (≥ 48 px de haut), DossierStamp (`CLASSIFIED`, `Nº 003`), ProgressIndicator `01 ━ 06`.
- Budget d'effets : max 3 effets du §2.4 par scène (ex. intro = neige + brouillard + grain).
- `prefers-reduced-motion` : neige off, travelling off, fondus seuls.

## 5. Assets phase 1 (tous SVG originaux)

Grinch rig + 10 expressions. Décors : montagne (3 plans parallaxe), repaire extérieur, bureau de surveillance, salle de coffres. Objets : coffre (couvercle séparé), moniteur, symboles sapin/cadeau/flocon/étoile. Visuel cadeau : silhouette illustrée placeholder (données fictives).

## 6. Storyboard technique, écrans de la phase 1

| Écran | Calques / effets | Grinch | Temps |
|---|---|---|---|
| 01 Intro | ciel, 3 montagnes parallaxe, repaire aux fenêtres vertes ; neige (≤ 80 flocons, canvas) + brume + grain ; travelling = translate/scale du groupe | entre par le bas droite, `Welcome` | titre à 3 s, tampon CLASSIFIED à 5 s, 3 répliques, bouton |
| 02 Briefing | bureau, 4 moniteurs de dossiers, lueur verte ; flash rouge « SECURITY SYSTEM ACTIVATED » | `Suspicious` puis `Laughing` | ~20 s |
| 04 Repaire | salle, N coffres = `GIFTS.length`, étiquettes `CLASSIFIED OBJECT 00x` | `Idle` puis sort | exploration libre |
| 06 Révélation (1 cadeau) | coffre, couvercle qui s'ouvre, cône de lumière, fiche dossier | `Surprised` → `Angry` | 20-40 s |

## 7. Risques

| Risque | Gravité | Parade |
|---|---|---|
| Grinch jugé « amateur » | critique | porte de validation planche d'expressions, plan B |
| Rendu « généré par IA / template » | haute | un seul DA, pas de composant générique, revue de captures à chaque lot |
| Fluidité mobile | haute | SVG/CSS transforms uniquement, neige canvas bornée, test headless 390×844 |
| Serveur local tué par manque de mémoire (vu au handoff) | moyenne | `next build` + export statique, je te demande avant de lancer tout serveur |
| Dérive de scope (10 écrans) | moyenne | lots, un seul écran à la fois, validation avant le suivant |

## 8. Lots

L0 scaffold + tokens → **L1 planche d'expressions (PORTE)** → L2 écran 01 → L3 écran 02 → L4 écrans 04 + 06. Chaque lot : build, captures mobile 390×844 + desktop 1440×900, critique, correction, puis tu valides.
