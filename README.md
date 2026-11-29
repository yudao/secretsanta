# 🎄 THE GRINCH FILES

> *« Un Secret Santa ? Chez moi ? Par ici, on appelle ça une effraction. »*
> — le Grinch, à l'entrée de son repaire

**THE GRINCH FILES** est un Secret Santa familial en forme de mini-jeu. Tes proches reçoivent un lien, entrent dans le repaire d'un Grinch de très mauvaise humeur, ouvrent des coffres en résolvant des épreuves, et finissent par découvrir **ta liste de cadeaux**, pendant que le Grinch les insulte avec affection.

Un seul site statique. Pas de serveur, pas de base de données, pas de compte, pas de pub. Le Grinch n'a pas de patience pour ça.

## Ce que ça fait

- Une intro cinéma avec le Grinch (10 expressions, dialogues réactifs, musique qui dérape).
- Un repaire avec des coffres, un par cadeau. Chaque coffre = une épreuve : **code à 4 chiffres**, **memory**, **énigmes**, **évasion laser**, **détective d'objets**.
- Une révélation par cadeau : photo, prix, lien du produit, et la justification mauvaise foi du Grinch.
- Un butin final que le visiteur envoie par WhatsApp, par mail, ou copie.
- La progression est gardée dans le navigateur (`localStorage`). Rien ne part ailleurs.

## Démarrer (le Grinch grogne, mais ça marche)

Il faut **Node 22** (c'est la version du CI).

```bash
git clone https://github.com/yudao/secretsanta.git
cd secretsanta
npm install
npm run dev        # http://localhost:3000
```

| Commande | Ce qu'elle fait |
|---|---|
| `npm run dev` | Serveur de dev, rechargement à chaud |
| `npm test` | Les tests du moteur (reducer, progression, épreuves) |
| `npm run lint` | ESLint |
| `npm run build` | Génère le site complet dans `out/` |
| `npm run preview` | Sert `out/` sur http://localhost:4173 (nécessite `python3`) |

> Ce projet tourne sur une version de Next.js qui a des changements cassants. Avant de toucher au code de l'app, lis `AGENTS.md` et les docs dans `node_modules/next/dist/docs/`. Pour juste changer les cadeaux, tu n'en as pas besoin.

## Où changer quoi (la partie « vol de cadeaux »)

Tout ce que tu veux personnaliser vit dans `src/data/` et `public/`. Aucun composant à modifier.

| Tu veux changer… | Fichier |
|---|---|
| **Les cadeaux** (nom, prix, lien, priorité, phrases du Grinch) | `src/data/gifts.ts` |
| **Les photos des cadeaux** | `public/gifts/` (WebP, nommées comme dans `gifts.ts`) |
| **Les épreuves** (code, memory, énigmes, laser, détective) | `src/data/challenges.ts` |
| **Les prénoms qui défilent** sur le premier écran | `src/data/names.ts` |
| **Les dialogues** du Grinch (intro, finale, râleries) | `src/data/dialogue.ts`, `mutters.ts`, `reactions.ts` |
| **L'adresse du site** | `public/CNAME` **et** la constante `SITE` dans `src/app/layout.tsx` |
| **L'aperçu WhatsApp** (image et phrase) | `public/og.jpg` et `PREVIEW` dans `src/app/layout.tsx` |
| **Les portraits du Grinch** | `public/grinch/*.webp` |
| **Les décors** | `public/scenes/*.webp` |
| **La musique** | `public/audio/` et `src/lib/audio/soundtrack.ts` |

### Ajouter un cadeau

Un cadeau, dans `src/data/gifts.ts`, ressemble à ça :

```ts
{
  id: "g1",
  reference: "001",                         // le numéro de dossier affiché
  name: "La cagoule de l'anonymat",
  description: "Pour que personne ne me reconnaisse le jour où je sourirai.",
  image: "/gifts/cagoule.webp",             // un fichier de public/gifts/
  price: 14.99,
  currency: "EUR",
  productUrl: "https://…",                  // optionnel
  priority: "low",                          // "low" | "medium" | "high"
  challengeId: "c1",                        // l'épreuve qui garde ce coffre (src/data/challenges.ts)
  sortOrder: 1,
  active: true,                             // false = le cadeau disparaît, sans le supprimer
  reveal: [ /* 3 variantes de ce que dit le Grinch quand le coffre s'ouvre */ ],
  chest: { x: 15.2, y: 60.7 },              // où le coffre se pose sur le décor, en % de l'image
}
```

À savoir :

- **`challengeId` doit correspondre à une épreuve existante.** Les épreuves sont validées par Zod au chargement : une faute et le build râle tout de suite, c'est voulu.
- **Le décor du repaire montre 5 coffres.** Au-delà, déplace les `chest` ou refais l'image (`public/scenes/lair-hall.webp`).
- `reveal` contient 3 variantes pour que la scène ne lasse pas. Chaque ligne a une `expression` du Grinch, des `beats` (il change de tête quand un mot arrive) et une `reply` (le bouton du visiteur).
- Les 10 expressions possibles : `idle`, `welcome`, `suspicious`, `angry`, `laughing`, `surprised`, `disappointed`, `thinking`, `victory`, `defeated`.

### Les épreuves

Cinq types, tous dans `src/data/challenges.ts` : `code`, `memory`, `riddle`, `laser`, `detective`. Chacune a une introduction, des indices, des messages de réussite et d'échec, et un nombre d'erreurs permises avant que le Grinch claque le coffre (sans pénalité, on recommence). Copie une épreuve existante et change-la, c'est le plus simple.

## Mettre en ligne en 5 minutes (fork → GitHub Pages)

Le chemin le plus court : tout se fait dans le navigateur, sans installer quoi que ce soit.

1. **Fork** : clique sur *Fork* en haut de cette page.
2. **Active Pages** dans ton fork : *Settings → Pages → Source : **GitHub Actions***. À faire avant le premier déploiement, sinon la publication échoue.
3. **Active les workflows** : onglet *Actions* → *I understand my workflows, go ahead and enable them*. GitHub les coupe par défaut sur les forks.
4. **Supprime `public/CNAME`** : ouvre le fichier sur GitHub, icône poubelle, *Commit changes*. Ce fichier réserve l'adresse de l'auteur, il n'a rien à faire chez toi. Ce commit lance le premier déploiement.
5. **Mets ta liste** : ouvre `src/data/gifts.ts` (icône crayon) et remplace les cadeaux, puis envoie tes photos par *Add file → Upload files* dans `public/gifts/`. Chaque commit sur `main` redéploie.
6. **Attends environ 2 minutes** (onglet *Actions*, pastille verte). Ton site est sur `https://<ton-pseudo>.github.io/<nom-du-fork>/`, l'adresse exacte s'affiche dans *Settings → Pages*.

Dernier détail : dans `src/app/layout.tsx`, remplace la constante `SITE` par l'adresse de l'étape 6 (sans slash final). Sinon la carte d'aperçu WhatsApp pointe vers l'adresse de l'auteur.

Si ça casse, l'onglet *Actions* dit pourquoi : le workflow lance aussi les tests, et une épreuve mal écrite fait râler le build exprès.

### Avec ton propre domaine (facultatif)

1. Garde `public/CNAME` et mets-y ton adresse, une seule ligne (`noel.example.com`).
2. Chez ton registrar, crée un enregistrement `CNAME` de `noel` vers `<ton-pseudo>.github.io`.
3. *Settings → Pages* : attends la validation du DNS, puis coche *Enforce HTTPS*.
4. Mets la même adresse dans la constante `SITE` de `src/app/layout.tsx`.

Avec un `CNAME`, le site est servi à la racine du domaine. Sans, le workflow ajoute tout seul le préfixe `/<nom-du-fork>` : tu n'as rien à régler.

## Pour les développeurs : build à la main, hébergement libre

Le site est **100 % statique** (`output: "export"`) : `npm run build` écrit tout dans `out/`, et n'importe quel hébergeur de fichiers fait l'affaire. Aucun serveur Node à garder en vie.

```bash
npm ci
npm test                 # facultatif, mais le Grinch aime les tests qui passent
npm run build            # → out/
npm run preview          # vérifier en local : http://localhost:4173
```

Ensuite, tu déposes `out/` où tu veux :

| Hébergeur | Réglage |
|---|---|
| **Netlify** | Build command `npm run build`, publish directory `out` |
| **Cloudflare Pages** | Build command `npm run build`, output directory `out` |
| **Vercel** | Il détecte Next.js, l'export statique est servi tel quel |
| **Ton serveur** (nginx, Caddy, Apache) | `rsync -a --delete out/ user@serveur:/var/www/noel/` |
| **Bucket** (S3, R2, GCS) | Envoie le contenu de `out/`, avec `index.html` comme page d'accueil |

À savoir :

- **Sous-chemin** : si le site n'est pas servi à la racine (`https://exemple.com/noel/`), construis avec `NEXT_PUBLIC_BASE_PATH=/noel npm run build`. À la racine d'un domaine, ne mets rien.
- **`public/CNAME` et `.github/workflows/pages.yml`** ne servent qu'à GitHub Pages. Ailleurs, supprime-les sans remords.
- **Nouveau cadeau, nouvelle photo ?** Rebuild, puis redépose `out/`. Les données sont compilées dans le site.
- **Sers le site en `https://`** : en `http://`, le bouton « copier la liste » passe par une méthode de secours moins fiable.
- `npm run dev` accepte un téléphone du même Wi-Fi (`http://<ip-du-mac>:3000`) : adapte `allowedDevOrigins` dans `next.config.ts` à ton réseau.

## Discrétion

- Le site est en `noindex` : les moteurs de recherche ne le listent pas. Le seul moyen d'y entrer, c'est le lien.
- **Le dépôt est public, donc `gifts.ts` aussi.** Quelqu'un qui fouille le code verra la liste. Pour un vrai secret, garde ta copie en dépôt privé.
- Rien dans le titre, l'aperçu, l'icône de l'onglet ou l'adresse ne mentionne le Grinch : c'est la surprise de l'intro. Garde ça en tête si tu changes `PREVIEW`.

## Faire ton propre Grinch

Les portraits actuels ont été générés avec Bing Image Creator, avec le même texte de base et seule la clause d'expression qui change. Pour en refaire (ou en ajouter), garde exactement ce texte, sinon les visages ne se fondent plus entre eux :

> Portrait of the Grinch, bust, facing the camera, mischievous green furry creature, tall fur tuft on top of the head, heavy angled dark eyebrows with wispy hairs, pale green eyes, glossy dark nose, pointed ears, dark cinematic lighting with soft green rim light, 3D animated film style, plain very dark green-black background, no scenery. Expression: …

Format : 1248×832, converti en WebP dans `public/grinch/`. La bible graphique complète est dans `CHARACTER-BIBLE.md`.

## Les autres fichiers

| Fichier | Quoi |
|---|---|
| `CDC.md` | Le cahier des charges d'origine, avec toutes les idées (pas toutes réalisées) |
| `CHARACTER-BIBLE.md` | La bible graphique du Grinch |
| `PHASE1.md` | Le journal de la première phase, en partie périmé |
| `scripts/shoot.mjs` | Captures d'écran du site buildé en vrai navigateur |

## Crédits

Fabriqué avec amour (et un peu de méchanceté) par [@yudao](https://github.com/yudao), avec l'aide de Claude.

**Musique**

- « Jingle Bells » et « Sneaky Snitch » : [Kevin MacLeod](https://incompetech.com), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- « Jingle Bells Rock » : [Sascha Ende](https://ende.app), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

**Images**

- Portraits du Grinch et décors : générés avec Bing Image Creator (MAI-Image-2.6-Flash).
- Photos de cadeaux : celles de la liste de l'auteur. **Remplace-les par les tiennes.**

**Technique**

- [Next.js](https://nextjs.org), [React](https://react.dev), [Tailwind CSS](https://tailwindcss.com), [Framer Motion](https://motion.dev), [Zod](https://zod.dev).
- Polices (Google Fonts, licence OFL) : Cormorant Garamond, Inter, Sedgwick Ave Display.

**Le Grinch**

Le Grinch est un personnage du Dr. Seuss (*How the Grinch Stole Christmas!*, 1957), marque de Dr. Seuss Enterprises et d'Universal. Ce projet est une œuvre de fan, **non officielle, non commerciale**, faite pour un cadre familial. Les portraits sont une interprétation originale, pas des images du film.

## Licence

Le **code** est sous licence MIT (voir `LICENSE`). Les **assets** (portraits, décors, musiques, photos de cadeaux) n'en font pas partie : ils gardent leurs licences d'origine, listées dans les crédits ci-dessus.

---

*Le Grinch tient à préciser qu'il n'a rien à voir avec la présence de ce README. Il ne l'a pas lu. Il l'a juste volé.* 🎁
