# Bible graphique — le Grinch (interprétation originale)

Source : 10 portraits générés avec Bing Image Creator (MAI-Image-2.6-Flash), `assets/grinch/*.jpg` → `public/grinch/*.webp` (1248×832, ~75 Ko). Prompts et état dans `assets/grinch/PROMPTS.md`. L'ancien rig SVG est dans `_legacy/svg-rig/` (abandonné : « on dirait un chien »).

- **Silhouette** : tête en poire, touffe de poils dressée sur le crâne, grandes oreilles pointues, nez-bulbe luisant, très large sourire, sourcils épais à longs poils.
- **Cadrage fixe** : buste, de face, fond uni noir-vert. Les 10 expressions partagent ce cadrage, donc elles se fondent l'une dans l'autre (fondu CSS 300 ms, pas de morphing).
- **Lumière** : liseré vert froid, fond sombre. Intégration : masque radial + « mare d'ombre » derrière (`GrinchStage`), grain et vignette par-dessus.
- **Expressions** : idle, welcome, suspicious, angry, laughing, surprised, disappointed, thinking, victory, defeated.
- **Cohérence** : générées avec le même texte de base (seule la clause « Expression: … » change). Pour en ajouter, réutiliser exactement ce texte (voir PROMPTS.md).
- **Interdits** : photoréalisme humain, copie d'images du film, dégradés néon, fond décoré derrière le portrait.
- **Droits** : usage familial privé, `noindex`. Le Grinch est une marque Universal / Dr. Seuss Enterprises.
