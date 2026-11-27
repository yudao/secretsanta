import type { DialogueLine } from "@/types/character";

// A conversation: every Grinch line is answered by a pre-written line from the player (`reply`, the button),
// and the next Grinch line reacts to it. `beats`: his face changes when that word (0-based) appears.
export const INTRO_LINES: readonly DialogueLine[] = [
  {
    text: "Oh non... Encore des visiteurs.",
    expression: "suspicious",
    beats: [
      { at: "Encore", expression: "disappointed" },
      { at: "visiteurs", expression: "angry" },
    ],
    reply: "Bonsoir ! On vient en paix.",
  },
  {
    text: "En paix ? Hmpf.",
    expression: "suspicious",
    beats: [{ at: "Hmpf", expression: "angry" }],
    reply: "Promis. On n'a rien cassé.",
  },
  {
    text: "Pas encore. Mais qui a laissé la porte ouverte ? On gèle, ici. Mon chocolat chaud est déjà tiède !",
    expression: "suspicious",
    beats: [
      { at: "Mais", expression: "angry" },
      { at: "gèle", expression: "disappointed" },
      { at: "chocolat", expression: "thinking" },
      { at: "tiède", expression: "angry" },
    ],
    reply: "Euh... c'est nous. Pardon.",
  },
  {
    text: "Évidemment.",
    expression: "disappointed",
    reply: "Désolés. Vraiment.",
  },
  {
    text: "Vous n'avez vraiment rien de mieux à faire à Noël ?",
    expression: "angry",
    beats: [
      { at: "vraiment", expression: "suspicious" },
      { at: "Noël", expression: "thinking" },
    ],
    reply: "Pas vraiment, non.",
  },
  {
    text: "Pas de dinde à rater ? Pas de cousin qui ronfle sur le canapé ?",
    expression: "suspicious",
    beats: [
      { at: "cousin", expression: "thinking" },
      { at: "ronfle", expression: "welcome" },
    ],
    reply: "La dinde, c'est déjà raté. Le cousin dort déjà.",
  },
  {
    text: "Hm. Pas bête.",
    expression: "thinking",
    beats: [{ at: "bête", expression: "welcome" }],
    reply: "Merci ! Et vous, qu'est-ce que vous aimez à Noël ?",
  },
  {
    text: "Ce que j'aime le plus à Noël ?",
    expression: "thinking",
    beats: [
      { at: "j'aime", expression: "welcome" },
      { at: "Noël", expression: "suspicious" },
    ],
    reply: "Oui... dites-nous.",
  },
  {
    text: "... Le 26 décembre.",
    expression: "suspicious",
    beats: [
      { at: "Le", expression: "welcome" },
      { at: "décembre", expression: "laughing" },
    ],
    reply: "Charmant.",
  },
  {
    text: "On m'a dit que vous apportiez de la joie. Laissez-la dehors, elle va salir le tapis.",
    expression: "welcome",
    beats: [
      { at: "apportiez", expression: "victory" },
      { at: "Laissez-la", expression: "angry" },
      { at: "salir", expression: "disappointed" },
    ],
    reply: "Elles sont jolies, pourtant, vos guirlandes.",
  },
  {
    text: "Jolies ?! Ces guirlandes ! Dix mille ampoules ! Qui paie l'électricité ? MOI ! C'est pas Versailles ici !!!",
    expression: "surprised",
    beats: [
      { at: "Ces", expression: "angry" },
      { at: "Dix", expression: "surprised" },
      { at: "Qui", expression: "suspicious" },
      { at: "MOI", expression: "angry" },
      { at: "Versailles", expression: "laughing" },
    ],
    reply: "Du calme... respirez.",
  },
  {
    text: "Respirer ? J'essaie. Mais mon chocolat chaud est tiède, ma porte était ouverte, et vous êtes là.",
    expression: "angry",
    beats: [
      { at: "J'essaie", expression: "thinking" },
      { at: "chocolat", expression: "disappointed" },
      { at: "porte", expression: "suspicious" },
      { at: "vous", expression: "angry" },
    ],
    reply: "On n'a pas touché à votre chocolat.",
  },
  {
    text: "Hmm. Je vous crois. À moitié. Je compte les guimauves, je vous préviens.",
    expression: "suspicious",
    beats: [
      { at: "crois", expression: "welcome" },
      { at: "moitié", expression: "suspicious" },
      { at: "guimauves", expression: "angry" },
    ],
    reply: "Compris. Pas touche aux guimauves.",
  },
  {
    text: "Bon. Puisque vous êtes là, autant vous expliquer pourquoi vous n'êtes PAS les bienvenus.",
    expression: "welcome",
    beats: [
      { at: "autant", expression: "victory" },
      { at: "PAS", expression: "angry" },
      { at: "bienvenus", expression: "welcome" },
    ],
    reply: "Alors expliquez-nous. Démarrons l'opération.",
  },
];

export const BRIEFING_LINES: readonly DialogueLine[] = [
  {
    text: "Il semblerait que certaines personnes cherchent à découvrir mes envies de cadeaux.",
    expression: "thinking",
    beats: [
      { at: 3, expression: "suspicious" },
      { at: 7, expression: "angry" },
    ],
    reply: "Nous ? Jamais de la vie.",
  },
  {
    text: "C'est évidemment une atteinte scandaleuse à ma vie privée.",
    expression: "disappointed",
    beats: [{ at: 3, expression: "angry" }],
    reply: "Quelle horreur. Vraiment.",
  },
  {
    text: "Et je vais vous empêcher de découvrir quoi que ce soit.",
    expression: "victory",
    beats: [{ at: 7, expression: "welcome" }],
    reply: "On verra bien.",
  },
  {
    text: "Bonne chance. Vous allez en avoir besoin.",
    expression: "welcome",
    beats: [
      { at: 2, expression: "victory" },
      { at: 6, expression: "laughing" },
    ],
    reply: "Défi accepté. Entrons dans la GrinchCave.",
  },
];
/** the security alert fires when this line appears */
export const BRIEFING_ALERT_AT = 3;

export const LAIR_LINES: readonly DialogueLine[] = [
  {
    text: "Vous n'êtes PAS les bienvenus dans ma secrète GrinchCave.",
    expression: "angry",
    beats: [
      { at: "secrète", expression: "suspicious" },
      { at: "GrinchCave", expression: "victory" },
    ],
    reply: "GrinchCave ? Comme la Batcave ?",
  },
  {
    text: "Oui... Batman m'a volé le brevet. Je ne m'en suis jamais remis.",
    expression: "angry",
    beats: [
      { at: "volé", expression: "disappointed" },
      { at: "jamais", expression: "thinking" },
    ],
    reply: "On est vraiment désolés pour vous.",
  },
  {
    text: "Ne touchez à rien. Ne regardez rien. Et surtout, ne respirez pas trop fort.",
    expression: "suspicious",
    beats: [
      { at: "regardez", expression: "angry" },
      { at: "respirez", expression: "laughing" },
    ],
    reply: "Compris. On respire à peine.",
  },
  {
    text: "Chaque coffre possède sa propre protection. Amusez-vous bien. Moi, je vais prendre un chocolat chaud.",
    expression: "victory",
    beats: [
      { at: "Amusez-vous", expression: "laughing" },
      { at: "chocolat", expression: "welcome" },
    ],
    reply: "Très bien. On explore.",
  },
];

export const REVEAL_LINES: readonly DialogueLine[] = [
  {
    text: "Non... NON...",
    expression: "surprised",
    beats: [{ at: 1, expression: "angry" }],
    reply: "Un souci ?",
  },
  {
    text: "Ce n'est absolument pas ce que vous croyez.",
    expression: "angry",
    beats: [{ at: 5, expression: "suspicious" }],
    reply: "Ah bon ? On croit quoi ?",
  },
  {
    text: "C'est simplement un objet que je trouve... légèrement intéressant.",
    expression: "thinking",
    beats: [
      { at: 6, expression: "suspicious" },
      { at: 7, expression: "disappointed" },
    ],
    reply: "Légèrement, hein... Voyons le dossier.",
  },
];

/** The hidden green lamp in the bookshelf: alarm, then he gives the whole list away. */
export const PANIC_LINES: readonly DialogueLine[] = [
  {
    text: "ALERTE ! ALERTE ! Qui a osé toucher à ma lampe verte ?!",
    expression: "surprised",
    beats: [{ at: "Qui", expression: "angry" }],
    reply: "Euh... c'était pas nous.",
  },
  {
    text: "Un tricheur ! Vous êtes des TRICHEURS !",
    expression: "angry",
    beats: [{ at: "TRICHEURS", expression: "surprised" }],
    reply: "On voulait juste regarder...",
  },
  {
    text: "Et savez-vous ce que je pense des tricheurs ?",
    expression: "thinking",
    beats: [{ at: "pense", expression: "suspicious" }],
    reply: "Que vous allez nous punir ?",
  },
  {
    text: "Je les ADORE.",
    expression: "suspicious",
    beats: [{ at: "ADORE", expression: "laughing" }],
    reply: "Vraiment ?",
  },
  {
    text: "Tenez, toute ma liste d'un coup. Et ne dites à personne que ça vient de moi.",
    expression: "victory",
    beats: [
      { at: "personne", expression: "suspicious" },
      { at: "moi", expression: "welcome" },
    ],
    reply: "Merci, chef. Motus.",
  },
];

/** The closing scene: the iris of an old cartoon shrinks around his head while he talks. */
export const FINALE_LINES: readonly DialogueLine[] = [
  {
    text: "C'est donc officiel ? Vous allez réellement acheter mes cadeaux ?",
    expression: "surprised",
    beats: [
      { at: "officiel", expression: "suspicious" },
      { at: "acheter", expression: "thinking" },
    ],
    reply: "Ceux qu'on a choisis, oui.",
  },
  {
    text: "Je dois reconnaître que vous avez un minimum de goût.",
    expression: "thinking",
    beats: [
      { at: "reconnaître", expression: "disappointed" },
      { at: "goût", expression: "welcome" },
    ],
    reply: "Merci, Grinch.",
  },
  {
    text: "Mais ne prenez pas l'habitude de me faire plaisir.",
    expression: "angry",
    beats: [
      { at: "l'habitude", expression: "suspicious" },
      { at: "plaisir", expression: "victory" },
    ],
    reply: "On essaiera de se retenir.",
  },
  {
    text: "Allez, voilà, c'est tout pour ce soir. Rentrez chez vous, bande de chenapans.",
    expression: "welcome",
    beats: [
      { at: "tout", expression: "victory" },
      { at: "chenapans", expression: "laughing" },
    ],
    reply: "Bonne nuit, Grinch !",
  },
];

/** After the iris closed and reopened: a grimace, and one last gag. */
export const FINALE_LAST: DialogueLine = {
  text: "Ah, et dites à Batman que mon avocat le rappellera.",
  expression: "angry",
  beats: [
    { at: "Batman", expression: "laughing" },
    { at: "avocat", expression: "victory" },
  ],
  reply: "",
};
