export const SAGAS = {
  infinity: {
    id: 'infinity',
    title: 'The Infinity Saga',
    subtitle: 'Phases 1 – 3 • The Rise of Earth’s Mightiest Heroes & The Mad Titan',
    welcomeText: 'Welcome to The Infinity Saga',
    themeColor: '#ffd60a',
    defaultBg: 'linear-gradient(135deg, #1a0b2e 0%, #3b185f 50%, #121016 100%)',
    overview:
      'Spanning from 1943 to 2023, the Infinity Saga follows the formation of the Avengers and the cosmic race to stop Thanos from collecting six singularities of creation—the Infinity Stones—to wipe out half of all life in the universe.',
    keyVillain: {
      name: 'Thanos (The Mad Titan)',
      bio: 'A warlord from Saturn’s moon Titan who witnessed his civilization collapse from overpopulation. Convinced that random, painless erasure of half of all life is the only salvation for the universe, he seeks all six Infinity Stones to wield with the Infinity Gauntlet.',
    },
    concepts: [
      {
        title: 'The Avengers Initiative',
        description:
          'Conceived by Nick Fury after encountering Captain Marvel and the Skrulls in 1995, uniting extraordinary individuals to fight battles humanity cannot win alone.',
      },
      {
        title: 'The Blip (2018–2023)',
        description:
          'Thanos’s Snap erased 50% of all living beings for five years until the Avengers executed the Time Heist in Endgame to restore everyone.',
      },
    ],
    infinityStones: [
      {
        name: 'Space Stone (The Tesseract)',
        color: '#00bbf9',
        power: 'Grants control over space—allows instant teleportation across the universe and opening wormholes.',
        movies: [
          'Captain America: The First Avenger',
          'Captain Marvel',
          'The Avengers',
          'Thor: Ragnarok',
          'Avengers: Infinity War',
        ],
      },
      {
        name: 'Mind Stone (Loki’s Scepter / Vision)',
        color: '#ffd60a',
        power: 'Controls minds, enhances intelligence, grants telepathy, and gave life to Vision and Wanda’s powers.',
        movies: [
          'The Avengers',
          'Avengers: Age of Ultron',
          'Captain America: Civil War',
          'Avengers: Infinity War',
        ],
      },
      {
        name: 'Reality Stone (The Aether)',
        color: '#ff2a55',
        power: 'Alters matter, physical laws, and reality itself into dark matter or illusions.',
        movies: [
          'Thor: The Dark World',
          'Guardians of the Galaxy (post-credits)',
          'Avengers: Infinity War',
        ],
      },
      {
        name: 'Power Stone (The Orb)',
        color: '#9b5de5',
        power: 'Unleashes catastrophic destructive energy and boosts the user’s physical strength.',
        movies: [
          'Guardians of the Galaxy',
          'Avengers: Infinity War',
        ],
      },
      {
        name: 'Time Stone (Eye of Agamotto)',
        color: '#00f5d4',
        power: 'Rewinds, fast-forwards, loops, and branches time itself.',
        movies: [
          'Doctor Strange',
          'Avengers: Infinity War',
          'Avengers: Endgame',
        ],
      },
      {
        name: 'Soul Stone (Vormir)',
        color: '#ff9e00',
        power: 'Commands life, death, and souls; requires sacrificing what you love most to claim it.',
        movies: [
          'Avengers: Infinity War',
          'Avengers: Endgame',
        ],
      },
    ],
  },
  multiverse: {
    id: 'multiverse',
    title: 'The Multiverse Saga',
    subtitle: 'Phases 4 – 6 • Fractured Realities & The Road to Avengers: Doomsday',
    welcomeText: 'Welcome to The Multiverse Saga',
    themeColor: '#ff70a6',
    defaultBg: 'linear-gradient(135deg, #2b091c 0%, #590d36 50%, #121016 100%)',
    overview:
      'Following the Time Heist and the death of He Who Remains at the Citadel at the End of Time, the Sacred Timeline branched into infinite parallel realities—setting the stage for catastrophic Incursions and Doctor Doom’s arrival.',
    keyVillain: {
      name: 'Multiversal Threats & Doctor Doom',
      bio: 'From Scarlet Witch’s Darkhold corruption and Kang’s Council to Victor von Doom rising across fractured realities, heroes must defend Earth-616 before colliding universes destroy everything.',
    },
    concepts: [
      {
        title: 'What is the Multiverse?',
        description:
          'An infinite web of parallel universes, alternate timelines, and variant realities where history unfolded differently—each designated by an Earth number (e.g., Earth-616, Earth-838).',
      },
      {
        title: 'Incursions',
        description:
          'When the boundary between two universes erodes due to multiversal travel or dreamwalking, causing two Earths to collide and annihilate one or both realities.',
      },
      {
        title: 'Anchor Beings',
        description:
          'A vital individual whose existence sustains the stability of an entire timeline; if an Anchor Being dies, their universe slowly decays over millennia.',
      },
    ],
    infinityStones: [],
  },
};

export const EARTHS = [
  { id: 'ALL', label: 'All Realities' },
  { id: 'Earth-616', label: 'Earth-616 (Sacred Timeline)' },
  { id: 'Earth-838', label: 'Earth-838 (Illuminati)' },
  { id: 'Earth-10005', label: 'Earth-10005 (X-Men / Deadpool)' },
  { id: 'Earth-828', label: 'Earth-828 (Fantastic Four)' },
  { id: 'Multiverse', label: 'Cross-Multiverse / Void' },
];