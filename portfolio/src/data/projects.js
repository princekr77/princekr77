export const FEATURED_PROJECTS = [
  {
    id: 'silent-city',
    title: 'The Silent City: Echo Run',
    badge: 'Featured',
    image: '/assets/projects/silent-city.png',
    imageAlt: 'The Silent City: Echo Run — frozen futuristic city scene',
    description:
      '3D Android Endless Runner. Story-driven gameplay with lane movement, Cinemachine, and Android deployment.',
    technologies: [
      { label: 'Unity', icon: 'unity' },
      { label: 'C#', icon: 'csharp' },
      { label: 'Android', icon: 'android' },
    ],
    links: [
      {
        label: 'itch.io',
        href: 'https://gamedevprince.itch.io/the-silent-city',
        type: 'itchio',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/princekr77/The-Silent-City-Echo-Run',
        type: 'github',
      },
    ],
  },
  {
    id: 'legend-of-tretaya',
    title: 'Legend of Tretaya',
    image: '/assets/projects/legend-of-tretaya.png',
    imageAlt: 'Legend of Tretaya — dark fantasy roguelike combat scene',
    description:
      'Hades-inspired roguelike action game with a boon system and intense combat.',
    technologies: [
      { label: 'Unity', icon: 'unity' },
      { label: 'C#', icon: 'csharp' },
      { label: 'PC', icon: 'pc' },
    ],
    links: [],
  },
  {
    id: 'monster-hunter',
    title: 'Monster Hunter',
    image: '/assets/projects/monster-hunter.png',
    imageAlt: 'Monster Hunter — fantasy monster battle scene',
    description:
      '3D action game featuring NavMesh enemy AI, patrol, chase, and attack mechanics.',
    technologies: [
      { label: 'Unity', icon: 'unity' },
      { label: 'C#', icon: 'csharp' },
      { label: 'AI', icon: 'ai' },
      { label: 'PC', icon: 'pc' },
    ],
    links: [],
  },
];

export const EXPERIMENTAL_PROJECTS = [
  {
    id: 'vr-shape-puzzle',
    title: 'VR Shape Puzzle',
    image: '/assets/projects/vr-shape-puzzle.png',
    imageAlt: 'VR Shape Puzzle — futuristic VR headset prototype',
    description: 'Hand-tracking-based VR puzzle game using Meta XR SDK.',
  },
  {
    id: 'triathlon-endurance',
    title: 'TRIATHLON: ENDURANCE',
    image: '/assets/projects/triathlon.png',
    imageAlt: 'Triathlon: Endurance — swimming, cycling, and running sports game',
    description:
      '3D sports game prototype featuring swimming, cycling, and running.',
  },
];
