import { parseChallenges } from "@/lib/challenge-schema";

// Placeholder challenges, validated with Zod when the module loads. One per demo gift (gift.challengeId).
export const CHALLENGES = parseChallenges([
  {
    id: "c1",
    type: "code",
    title: "Le verrou à quatre chiffres",
    introduction:
      "Ce coffre est protégé par un code à quatre chiffres. Je l'ai sécurisé moi-même. Il est donc inviolable.",
    configuration: {
      clues: [
        {
          text: "Le premier chiffre est le nombre de lettres dans GRINCH.",
          digit: 6,
        },
        {
          text: "Le deuxième chiffre est le nombre de rennes célèbres que je tolère.",
          digit: 0,
        },
        {
          text: "Le troisième chiffre est le double du nombre de fois où j'ai souri cette année. Une seule fois. Par accident.",
          digit: 2,
        },
        {
          text: "Le dernier chiffre est la somme des trois premiers, moins 5. Oui, il faut compter.",
          digit: 3,
        },
      ],
    },
    hints: [
      "GRINCH : G, R, I, N, C, H. Comptez, ce n'est pas si dur.",
      "Les rennes célèbres que je tolère ? Aucun. Zéro.",
      "Un sourire, doublé, ça fait deux. Ensuite : 6 + 0 + 2, puis moins 5.",
    ],
    successMessage: [
      "Impossible. Vous avez trouvé le code.",
      "Ce verrou m'a coûté une fortune. Merci pour rien.",
    ],
    failureMessages: [
      "Mauvais code. Même mon chat aurait trouvé.",
      "Non. Réfléchissez, c'est un concept nouveau pour vous.",
      "Pas du tout. Je suis presque vexé pour vous.",
    ],
    maxMistakes: 1,
  },
  {
    id: "c2",
    type: "memory",
    title: "La mémoire des cadeaux",
    introduction:
      "Rien de compliqué : retrouvez les paires. Mes assistants font ça mieux que vous, probablement.",
    configuration: {
      symbols: ["tree", "gift", "snowflake", "star", "bell", "candy"],
    },
    hints: ["Commencez par un coin. Je dis ça sans aucune générosité."],
    successMessage: ["Bravo. Votre mémoire est horripilante."],
    failureMessages: [
      "Raté. Les cartes se moquent de vous.",
      "Vous les avez vues, pourtant.",
      "On y est presque. Non, je mens.",
    ],
    maxMistakes: 5,
    reactEvery: 1,
  },
  {
    id: "c3",
    type: "riddle",
    title: "Les énigmes du placard",
    introduction:
      "Deux devinettes. Quatre réponses chacune. Une seule est bonne. Je parie sur votre échec.",
    configuration: {
      rounds: [
        {
          riddle:
            "Je rassemble toute la famille autour d'une table. Je déclenche des disputes et de la mauvaise foi. Personne ne lit jamais mes règles, mais tout le monde prétend les connaître. Je finis toujours au fond d'un placard. Qui suis-je ?",
          choices: [
            { label: "Un puzzle de mille pièces", correct: false },
            { label: "Un jeu de cartes", correct: false },
            { label: "Un jeu de société", correct: true },
            { label: "Une raclette", correct: false },
          ],
        },
        {
          riddle:
            "Je brille de mille ampoules, je pends partout sans jamais tomber, et je coûte une fortune au Grinch en électricité. Qui suis-je ?",
          choices: [
            { label: "Un lustre", correct: false },
            { label: "Une bougie parfumée", correct: false },
            { label: "Une guirlande", correct: true },
            { label: "Une lampe de chevet", correct: false },
          ],
        },
      ],
    },
    hints: [
      "Relisez bien chaque détail : un seul mot suffit à écarter une réponse.",
    ],
    successMessage: ["Évidemment que c'est ça. Je vous testais."],
    failureMessages: [
      "Non. Ce n'est même pas proche.",
      "Vous avez écouté l'énigme, au moins ?",
      "Cette réponse me fait de la peine. Pour vous.",
    ],
    maxMistakes: 1,
  },
  {
    id: "c4",
    type: "detective",
    title: "La photo floue",
    introduction:
      "Une photo floue. Quelques indices. Un seul bon nom. Je serais très surpris que vous trouviez.",
    configuration: {
      image: "/gifts/antivol.webp",
      clues: [
        "Il hurle quand on y touche. Contrairement à moi, lui a une bonne raison.",
        "Il se glisse dans un disque de frein. Pas dans un sac, pas dans une poche.",
        "Il a trois clés. Je n'en prête aucune, même pas la petite.",
      ],
      choices: [
        { label: "Un cadenas de vélo", correct: false },
        { label: "Un antivol à alarme", correct: true },
        { label: "Une alarme de maison", correct: false },
        { label: "Un détecteur de fumée", correct: false },
      ],
    },
    successMessage: [
      "Un antivol. Oui. Bon. Vous avez de bons yeux, c'est agaçant.",
    ],
    failureMessages: [
      "Non. Débloquez un indice, vous en avez besoin.",
      "Ça n'a aucun rapport. Relisez les indices.",
      "Faux. Mais courageux.",
    ],
    maxMistakes: 1,
  },
  {
    id: "c5",
    type: "laser",
    title: "Le couloir à lasers",
    introduction:
      "Traversez la grille sans toucher un laser. Aucun couloir n'est libre : ils s'allument à tour de rôle, et il faudra bien en traverser. Ils sont très méchants.",
    configuration: {
      grid: [
        "S..L..",
        "LMLMLM",
        "M.#.L.",
        "MLMLML",
        ".L#.M.",
        "LMLMLM",
        "..M..L",
        ".....T",
      ],
    },
    hints: [
      "Il y a deux sortes de lasers : ils s'allument à tour de rôle, jamais ensemble.",
      "Attendez sur une case grise que le laser voisin s'éteigne, puis foncez : vous avez le temps de faire deux pas, pas plus.",
      "Si vous êtes touché, retour au départ. Respirez.",
    ],
    successMessage: ["Pas une brûlure. Je suis déçu."],
    failureMessages: [
      "Touché. Ça sent le poil grillé.",
      "Un laser, ça brûle. Je vous l'avais dit.",
      "Retour à la case départ. Mon moment préféré.",
    ],
    maxMistakes: 1,
  },
]);
