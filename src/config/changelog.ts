/** Notes de mise à jour : l'écran « Mise à jour » s'affiche une fois par version, jusqu'à ce que le joueur appuie sur OK. */
export const APP_VERSION = '1.8';
export const CHANGELOG: { version: string; title: string; items: { icon: string; text: string }[] }[] = [
  {
    version: '1.8',
    title: 'Nouveau deck : Team Arc-en-ciel',
    items: [
      { icon: '🌈', text: 'Nouveau deck Team Arc-en-ciel : Adahi Fierté et Adahi Voyageur (Épiques)' },
      { icon: '🏆', text: 'Adahi & la Team Arc-en-ciel : nouvelle carte Secrète ultra rare' },
    ],
  },
  {
    version: '1.7',
    title: 'Nouveau deck : Steeve Michelet',
    items: [
      { icon: '🧚', text: 'Nouveau deck Steeve Michelet : Soupir, Survolté, Rétro (Épiques) et Steeve & son Amour (Mythique)' },
      { icon: '🦇', text: 'Rappel : le deck Transylvanie (Sanjana et Patrice) est aussi arrivé' },
    ],
  },
  {
    version: '1.6',
    title: 'Nouveau deck : Transylvanie',
    items: [
      { icon: '🦇', text: 'Nouveau deck Transylvanie : Sanjana (3 cartes) et Patrice (2 cartes)' },
      { icon: '📖', text: 'Album et collection mieux rangés : les cartes tiennent dans l’écran' },
      { icon: '⚡', text: 'Application plus fluide' },
    ],
  },
  {
    version: '1.5',
    title: 'Les Voyageuses Anglaises débarquent',
    items: [
      { icon: '✈️', text: '5 nouvelles cartes : Nikita Smith, Miss Drafts, New Caroline, Caroline Léopard (Gold) et Lillie' },
      { icon: '🎴', text: 'Nouveau Pack Voyageuse Anglaise : 5 cartes Ultra Rares, jusqu’au 31 décembre' },
      { icon: '💥', text: 'Révélations de folie : éclats, coups de lame, colonnes de lumière, portails et impacts manga selon la rareté' },
      { icon: '🔔', text: 'Notifications sur ton téléphone : booster prêt, amis, échanges et nouveautés' },
    ],
  },
];
