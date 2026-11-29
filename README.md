<div align="center">

<img src="docs/img/banner.jpg" alt="THE GRINCH FILES : le Grinch sourit de toutes ses dents devant son repaire et annonce « Cinq coffres. Cinq épreuves. Zéro pitié. »" width="100%">

<br>

**Un Secret Santa familial en forme de jeu d'infiltration, hébergé par un Grinch qui vous déteste.**
<br>
<sub>Un lien à envoyer, cinq coffres à ouvrir, ta liste de cadeaux au bout. Personne n'en sort sans une insulte.</sub>

<br>

[![Licence MIT](https://img.shields.io/badge/licence-MIT-2ea043?style=flat-square)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-000?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![GitHub Pages](https://img.shields.io/badge/d%C3%A9ploy%C3%A9%20sur-GitHub%20Pages-222?style=flat-square&logo=github)](#en-ligne)
![Backend](https://img.shields.io/badge/backend-0%20%E2%82%AC%2C%20le%20Grinch%20est%20radin-b9e66a?style=flat-square)
![Humeur du Grinch](https://img.shields.io/badge/humeur%20du%20Grinch-ex%C3%A9crable-b9e66a?style=flat-square)

[**Démarrer**](#demarrer) ·
[**Personnaliser**](#personnaliser) ·
[**Mettre en ligne**](#en-ligne) ·
[**Pour les devs**](#developpeurs) ·
[**Crédits**](#credits)

</div>

<br>

## <img src="docs/img/grinch/idle.png" width="44" align="absmiddle"> Le principe

> *« Un lien, cinq coffres, et moi au milieu qui juge tout le monde. »*

Tu envoies un lien à ta famille. Ils entrent chez le Grinch, ouvrent des coffres en réussissant des épreuves pendant qu'il les insulte, et repartent avec **ta liste de cadeaux**. Tu as ton Noël, il a sa mauvaise foi.

Un seul site statique : pas de serveur, pas de compte, pas de base de données, pas de pub. Le Grinch refuse de partager ses cookies.

> [!IMPORTANT]
> **Cinq cadeaux, pas un de plus, pas un de moins.** Le repaire est une image où cinq coffres sont dessinés (`public/scenes/lair-hall.webp`), chacun gardé par une épreuve. Un autre nombre, c'est refaire l'image et recaler le code. Le Grinch ne négocie pas, et il n'a pas de budget pour un sixième coffre.

<a id="demarrer"></a>

## <img src="docs/img/grinch/suspicious.png" width="44" align="absmiddle"> Démarrer

> *« Node 22. Pas 18, pas 20. Je vous surveille. »*

```bash
git clone https://github.com/yudao/secretsanta.git
cd secretsanta
npm install
npm run dev          # http://localhost:3000
```

`npm test` lance les tests, `npm run build` écrit le site dans `out/`, `npm run preview` le sert sur le port 4173.

<a id="personnaliser"></a>

## <img src="docs/img/grinch/angry.png" width="44" align="absmiddle"> Personnaliser les 5 cadeaux

> *« Ce sont MES cadeaux. Vous ne faites que les remplacer. Délicatement. »*

Tout se règle dans `src/data/` et `public/`, sans fouiller dans le code.

| Tu veux changer… | Où |
|---|---|
| **Les 5 cadeaux** : nom, prix, lien, priorité, phrases du Grinch | `src/data/gifts.ts` |
| **Leurs photos** (WebP) | `public/gifts/` |
| **Les épreuves** : code, memory, énigmes, laser, détective | `src/data/challenges.ts` |
| **Les prénoms** qui défilent sur le premier écran | `src/data/names.ts` |
| **Les répliques** du Grinch | `src/data/dialogue.ts`, `mutters.ts`, `reactions.ts` |
| **L'adresse** du site | `public/CNAME` et `SITE` dans `src/app/layout.tsx` |
| **L'aperçu WhatsApp** | `public/og.jpg` et `PREVIEW` dans `src/app/layout.tsx` |

Un cadeau ressemble à ça :

```ts
{
  id: "g1",
  name: "La cagoule de l'anonymat",
  description: "Pour que personne ne me reconnaisse le jour où je sourirai.",
  image: "/gifts/cagoule.webp",     // une photo de public/gifts/
  price: 14.99,
  productUrl: "https://…",
  priority: "low",                  // "low" | "medium" | "high"
  challengeId: "c1",                // l'épreuve qui garde le coffre (challenges.ts)
  reveal: [ /* 3 façons dont le Grinch réagit à l'ouverture */ ],
  chest: { x: 15.2, y: 60.7 },      // où le coffre est dessiné dans l'image, en %
}
```

`challengeId` doit pointer vers une épreuve qui existe : elles sont validées au démarrage, et une faute fait râler le build. C'est voulu.

<a id="en-ligne"></a>

## <img src="docs/img/grinch/victory.png" width="44" align="absmiddle"> En ligne en 5 minutes

> *« Cinq minutes. Même moi, je n'arrive pas à saboter ça. »*

Le plus simple : **fork, GitHub Pages, et c'est tout**. Tout se fait dans le navigateur.

1. **Fork** ce dépôt (bouton *Fork*, en haut).
2. Dans ton fork : *Settings → Pages → Source : **GitHub Actions***. À faire avant le premier déploiement.
3. Onglet *Actions* : *I understand my workflows, go ahead and enable them*. GitHub les coupe par défaut sur les forks.
4. **Supprime `public/CNAME`** (ouvre le fichier, icône poubelle, *Commit*). Il réserve l'adresse de l'auteur, il n'a rien à faire chez toi. Ce commit lance le premier déploiement.
5. Remplace tes 5 cadeaux dans `src/data/gifts.ts` (icône crayon) et envoie tes photos dans `public/gifts/` (*Add file → Upload files*). Chaque commit redéploie.
6. Attends 2 minutes. Le site est sur `https://<ton-pseudo>.github.io/<nom-du-fork>/`.

Dernier détail : dans `src/app/layout.tsx`, remplace `SITE` par cette adresse, sinon l'aperçu WhatsApp pointe chez l'auteur.

<details>
<summary><b>Avec ton propre domaine</b></summary>

<br>

1. Garde `public/CNAME` et mets-y ton adresse, une ligne (`noel.example.com`).
2. Chez ton registrar, crée un enregistrement `CNAME` de `noel` vers `<ton-pseudo>.github.io`.
3. *Settings → Pages* : attends la validation du DNS, puis coche *Enforce HTTPS*.
4. Mets la même adresse dans `SITE` (`src/app/layout.tsx`).

Avec un `CNAME`, le site est servi à la racine. Sans, le workflow ajoute tout seul le préfixe `/<nom-du-fork>`.

</details>

<a id="developpeurs"></a>

## <img src="docs/img/grinch/thinking.png" width="44" align="absmiddle"> Pour les développeurs

> *« Statique, hein ? Donc rien à pirater. Je réfléchis encore… »*

Le site est **100 % statique** (`output: "export"`) : `npm run build` écrit tout dans `out/`, et n'importe quel hébergeur de fichiers fait l'affaire. Pas de serveur Node à garder en vie.

```bash
npm ci && npm test && npm run build     # → out/
npm run preview                         # vérifier en local : http://localhost:4173
```

| Hébergeur | Réglage |
|---|---|
| **Netlify** | build `npm run build`, publish directory `out` |
| **Cloudflare Pages** | build `npm run build`, output directory `out` |
| **Vercel** | Il détecte Next.js, l'export statique est servi tel quel |
| **Ton serveur** (nginx, Caddy…) | `rsync -a --delete out/ user@serveur:/var/www/noel/` |
| **Bucket** (S3, R2, GCS) | Envoie le contenu de `out/`, `index.html` en page d'accueil |

- **Sous-chemin** (`https://exemple.com/noel/`) : `NEXT_PUBLIC_BASE_PATH=/noel npm run build`. À la racine d'un domaine, ne mets rien.
- `public/CNAME` et `.github/workflows/pages.yml` ne servent qu'à GitHub Pages : ailleurs, supprime-les.
- Les données sont compilées dans le site : nouveau cadeau, nouvelle photo, nouveau build.
- Sers le site en `https://` : en `http://`, le bouton « copier la liste » passe par une méthode de secours moins fiable.
- ⚠️ Ce projet tourne sur une version de Next.js à changements cassants. Avant de toucher au code de l'app, lis `AGENTS.md` et `node_modules/next/dist/docs/`.

## <img src="docs/img/grinch/surprised.png" width="44" align="absmiddle"> Discrétion

> *« Quoi ?! Le dépôt est PUBLIC ? Et ma liste de cadeaux avec ? »*

Le site est en `noindex` : seul le lien y mène. Rien dans le titre, l'aperçu, l'icône ou l'adresse ne parle du Grinch, c'est la surprise de l'intro, alors garde-le en tête si tu changes `PREVIEW`.

**Le dépôt est public, donc `gifts.ts` aussi.** Pour un vrai secret, garde ta copie en dépôt privé.

<details>
<summary><b>Faire ton propre Grinch</b></summary>

<br>

Les portraits ont été générés avec Bing Image Creator, avec le même texte de base : seule la clause d'expression change. Pour en refaire, garde ce texte à l'identique, sinon les visages ne se fondent plus entre eux.

> Portrait of the Grinch, bust, facing the camera, mischievous green furry creature, tall fur tuft on top of the head, heavy angled dark eyebrows with wispy hairs, pale green eyes, glossy dark nose, pointed ears, dark cinematic lighting with soft green rim light, 3D animated film style, plain very dark green-black background, no scenery. Expression: …

Dix expressions : `idle`, `welcome`, `suspicious`, `angry`, `laughing`, `surprised`, `disappointed`, `thinking`, `victory`, `defeated`. Format 1248×832 en WebP dans `public/grinch/`. Détails dans [`CHARACTER-BIBLE.md`](CHARACTER-BIBLE.md).

</details>

<a id="credits"></a>

## <img src="docs/img/grinch/laughing.png" width="44" align="absmiddle"> Crédits

> *« Merci à ceux qui m'ont fait si laid. Pardon : si charmant. »*

Fabriqué avec amour et une bonne dose de méchanceté par [@yudao](https://github.com/yudao), avec l'aide de Claude.

- **Musique** : « Jingle Bells » et « Sneaky Snitch » de [Kevin MacLeod](https://incompetech.com), « Jingle Bells Rock » de [Sascha Ende](https://ende.app). Toutes sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **Images** : portraits et décors générés avec Bing Image Creator. Les photos de cadeaux sont celles de la liste de l'auteur : **remplace-les par les tiennes**.
- **Technique** : [Next.js](https://nextjs.org), [React](https://react.dev), [Tailwind CSS](https://tailwindcss.com), [Framer Motion](https://motion.dev), [Zod](https://zod.dev). Polices Cormorant Garamond, Inter et Sedgwick Ave Display (Google Fonts, OFL).
- **Le Grinch** est un personnage du Dr. Seuss (*How the Grinch Stole Christmas!*, 1957), marque de Dr. Seuss Enterprises et d'Universal. Projet de fan, **non officiel et non commercial**, pour un cadre familial. Les portraits sont une interprétation originale, pas des images du film.

## <img src="docs/img/grinch/disappointed.png" width="44" align="absmiddle"> Licence

> *« Libre, MIT, copiez tout. Ça me brise le cœur de glace. »*

Le **code** est sous licence [MIT](LICENSE). Les **assets** (portraits, décors, musiques, photos) n'en font pas partie : ils gardent leurs licences d'origine, listées ci-dessus.

<br>

<div align="center">

<img src="docs/img/grinch/defeated.png" width="72" alt="Le Grinch, vaincu">

<sub>Le Grinch tient à préciser qu'il n'a rien à voir avec ce README. Il ne l'a pas lu. Il l'a juste volé. 🎁</sub>

</div>
