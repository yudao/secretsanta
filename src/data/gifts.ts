import type { Gift } from "@/types/gift";

/**
 * The real list. Change a name, price, link or photo here and redeploy: nothing else needs touching.
 * Photos live in public/gifts/. `chest` is where the chest sits in the lair picture (% of its width/height).
 */
export const GIFTS: readonly Gift[] = [
  {
    id: "g1",
    reference: "001",
    name: "La cagoule de l'anonymat",
    description:
      "Une cagoule thermique. Pour que personne ne me reconnaisse le jour où je sourirai. Ça n'arrivera pas, mais on ne sait jamais.",
    image: "/gifts/cagoule.webp",
    price: 14.99,
    currency: "EUR",
    productUrl:
      "https://www.amazon.fr/ROCKBROS-Cagoule-Balaclava-Coupe-Vent-Thermique/dp/B07ZPTZ2GH",
    priority: "low",
    challengeId: "c1",
    sortOrder: 1,
    active: true,
    reveal: [
      {
        text: "Ma cagoule ! Vous avez fouillé dans mes affaires !",
        expression: "angry",
        beats: [{ at: "fouillé", expression: "surprised" }],
        reply: "Elle a l'air très discrète.",
      },
      {
        text: "Elle me sert à passer inaperçu. Sans elle, tout le monde me reconnaît. C'est épuisant, d'être craint.",
        expression: "suspicious",
        beats: [
          { at: "inaperçu", expression: "welcome" },
          { at: "épuisant", expression: "disappointed" },
        ],
        reply: "Pauvre de vous.",
      },
      {
        text: "Cagoule thermique, pour mes escapades nocturnes. Ne cherchez pas.",
        expression: "thinking",
        beats: [{ at: "nocturnes", expression: "laughing" }],
        reply: "Voyons le dossier.",
      },
    ],
    chest: { x: 15.2, y: 60.7 },
  },
  {
    id: "g2",
    reference: "002",
    name: "Le déluge sous contrôle",
    description:
      "Une combinaison de pluie étanche. La pluie ne me fait rien : ma bonne humeur est déjà totalement noyée.",
    image: "/gifts/combinaison.webp",
    price: 44.99,
    currency: "EUR",
    productUrl:
      "https://www.amazon.fr/RIDEIRON-Combinaison-Imperm%C3%A9able-Amovible-R%C3%A9fl%C3%A9chissantes/dp/B0FJRKBWQ5",
    priority: "low",
    challengeId: "c2",
    sortOrder: 2,
    active: true,
    reveal: [
      {
        text: "Ma combinaison de pluie ! Elle est sèche, hein ? Dites-moi qu'elle est sèche.",
        expression: "surprised",
        beats: [{ at: "sèche", expression: "suspicious" }],
        reply: "Elle est impeccable.",
      },
      {
        text: "Quinze mille millimètres d'étanchéité. La pluie me déteste autant que vous.",
        expression: "suspicious",
        beats: [
          { at: "Quinze", expression: "victory" },
          { at: "déteste", expression: "laughing" },
        ],
        reply: "Alors on est quittes.",
      },
      {
        text: "Les bandes réfléchissantes ? Pour qu'on me voie venir de loin. C'est dissuasif.",
        expression: "thinking",
        beats: [{ at: "réfléchissantes", expression: "laughing" }],
        reply: "Voyons le dossier.",
      },
    ],
    chest: { x: 27.2, y: 57.7 },
  },
  {
    id: "g3",
    reference: "003",
    name: "Le coffre portatif",
    description:
      "Un sac à dos étanche pour casque. Pour transporter mes trouvailles. Je ne parle pas de vos cadeaux : ils sont déjà les miens.",
    image: "/gifts/sac.webp",
    price: 43.99,
    currency: "EUR",
    productUrl:
      "https://www.amazon.fr/dp/B0FG2WB7QW/ref=twister_B0B5ZTNKGD?_encoding=UTF8&psc=1",
    priority: "medium",
    challengeId: "c3",
    sortOrder: 3,
    active: true,
    reveal: [
      {
        text: "Mon sac à dos ! Il est vide, je vous jure !",
        expression: "surprised",
        beats: [{ at: "vide", expression: "suspicious" }],
        reply: "On vérifie.",
      },
      {
        text: "Il est étanche, pour le casque. Et pour tout ce que je ramasse. Dans les cheminées.",
        expression: "suspicious",
        beats: [
          { at: "ramasse", expression: "laughing" },
          { at: "cheminées", expression: "angry" },
        ],
        reply: "Dans les cheminées ?",
      },
      {
        text: "Disons que ce sac a vu des choses. Il ne parlera pas. Contrairement à vous.",
        expression: "thinking",
        beats: [{ at: "parlera", expression: "suspicious" }],
        reply: "Voyons le dossier.",
      },
    ],
    chest: { x: 47.8, y: 62.5 },
  },
  {
    id: "g4",
    reference: "004",
    name: "Le hurleur de poche",
    description:
      "Un antivol à alarme. Personne ne touchera à mes affaires. Même pas le Père Noël, et surtout pas lui.",
    image: "/gifts/antivol.webp",
    price: 25.95,
    currency: "EUR",
    productUrl:
      "https://www.amazon.fr/Warrior-WA6Y-Certification-Universelle-%C3%A9lectrique/dp/B082332CP2",
    priority: "high",
    challengeId: "c4",
    sortOrder: 4,
    active: true,
    reveal: [
      {
        text: "Mon antivol ! Ne le faites pas hurler !",
        expression: "surprised",
        beats: [{ at: "hurler", expression: "angry" }],
        reply: "Il hurle vraiment ?",
      },
      {
        text: "Cent dix décibels. C'est moi un lundi matin, en version polie.",
        expression: "suspicious",
        beats: [
          { at: "décibels", expression: "victory" },
          { at: "lundi", expression: "disappointed" },
        ],
        reply: "On mettra des bouchons.",
      },
      {
        text: "Personne ne touche à ma moto. Ni à mes cadeaux. Surtout pas à mes cadeaux.",
        expression: "angry",
        beats: [
          { at: "moto", expression: "suspicious" },
          { at: "cadeaux", expression: "angry" },
        ],
        reply: "Voyons le dossier.",
      },
    ],
    chest: { x: 68.5, y: 59.5 },
  },
  {
    id: "g5",
    reference: "005",
    name: "Le souffle du traîneau",
    description:
      "Un gonfleur de pneus portable. Pour les pneus du traîneau. Et accessoirement, pour mon ego, qui n'en a aucun besoin.",
    image: "/gifts/gonfleur.webp",
    price: 29.77,
    currency: "EUR",
    productUrl: "https://www.amazon.fr/gp/aw/d/B09MYNX9BV",
    priority: "high",
    challengeId: "c5",
    sortOrder: 5,
    active: true,
    reveal: [
      {
        text: "Mon gonfleur ! Il gonfle tout ce qui me résiste !",
        expression: "surprised",
        beats: [{ at: "gonfle", expression: "laughing" }],
        reply: "Même votre ego ?",
      },
      {
        text: "Mes pneus. Je parlais de mes pneus. Mon ego n'a aucun besoin d'air.",
        expression: "angry",
        beats: [
          { at: "pneus", expression: "suspicious" },
          { at: "ego", expression: "angry" },
        ],
        reply: "On n'a rien dit.",
      },
      {
        text: "Un gonfleur de poche. Pratique pour les crevaisons. Et pour les ballons des fêtes que je déteste.",
        expression: "thinking",
        beats: [{ at: "ballons", expression: "disappointed" }],
        reply: "Voyons le dossier.",
      },
    ],
    chest: { x: 81.7, y: 63.1 },
  },
];

export const PRIORITY_LABEL = {
  low: "À SURVEILLER",
  medium: "CONVOITÉ",
  high: "TRÈS CONVOITÉ",
} as const;
