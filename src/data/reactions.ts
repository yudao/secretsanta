/** Reaction library (CDC §8.2). Lines are picked by event and never repeat back to back. */
export const REACTIONS = {
  positive: [
    "Pas mal. Je le dis avec dégoût.",
    "Bravo. Ne vous y habituez pas.",
    "Hm. Quelqu'un a pris son café ce matin.",
    "C'est bien. Je n'ai rien dit.",
    "Un point pour vous. Un seul.",
  ],
  negative: [
    "HA ! Je savais que vous n'étiez pas très doués.",
    "Même mes verrous commencent à avoir pitié de vous.",
    "Non. Vraiment non.",
    "Vous faites ça exprès, n'est-ce pas ?",
    "C'est à ce niveau-là, votre niveau ?",
  ],
  sarcastic: [
    "Vous avez vraiment besoin d'un tutoriel pour ouvrir une porte ?",
    "Un indice ? Déjà ? Quelle fierté.",
    "Prenez votre temps. Moi, j'ai l'éternité.",
    "Je crois en vous. Non, pardon, je plaisante.",
    "Continuez. Ça me réchauffe le cœur.",
  ],
  surprise: [
    "Attendez... QUOI ?",
    "C'est impossible. Recommencez, pour voir.",
    "Ce verrou était censé être infaillible.",
    "Là, je suis surpris. Ne le répétez à personne.",
    "Comment ? Mais... non.",
  ],
  progress: [
    "Un coffre de moins. Je reste serein.",
    "Encore un dossier déclassifié. Mes avocats vont adorer.",
    "Vous avancez. C'est inquiétant.",
    "Il en reste. Je respire.",
    "Un de plus. Mon chocolat chaud refroidit.",
  ],
  finale: [
    "C'est donc officiel ? Vous allez réellement acheter mes cadeaux ?",
    "Je dois reconnaître que vous avez un minimum de goût.",
    "Mais ne prenez pas l'habitude de me faire plaisir.",
  ],
} as const;
