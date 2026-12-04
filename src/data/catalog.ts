import type { RarityId } from '../config/game';

/**
 * CATALOGUE DES PERSONNAGES
 * ─────────────────────────
 * Pour ajouter tes images : dépose-les dans public/cards/ puis renseigne `image`
 * (ex: image: '/cards/patron-legendaire.webp'). Format conseillé : 750×1050 (5:7), WebP.
 * Sans image, une illustration temporaire est générée automatiquement.
 * Après modification : `npm run seed` puis applique supabase/seed.sql.
 */

export interface Variant {
  id: string; // unique, stable — ne jamais renommer une fois en ligne
  /** nom de la personne quand le deck en regroupe plusieurs */
  who?: string;
  rarity: RarityId;
  title: string; // nom de la version (ex: « Édition Nuit Blanche »)
  image?: string;
  /** l'image est déjà une carte complète (cadre + textes) : on n'ajoute pas notre cadre */
  fullCard?: boolean;
  /** largeur/hauteur de l'image (2/3 par défaut, 3/4 pour les cartes 864×1152) */
  ratio?: number;
  flavor?: string;
}

/** Un « deck » : une série de cartes (une personne ou un groupe). */
export interface Character {
  id: string;
  name: string;
  bio: string;
  variants: Variant[];
}

export const CHARACTERS: Character[] = [
  {
    id: 'toti',
    name: 'Toti Pro',
    bio: 'Rappeur freestyler. Il erre dans sa caravane en crachant des freestyles légendaires.',
    variants: [
      { id: 'toti-freestyler', rarity: 'commune', title: 'Rappeur Freestyler', image: 'cards/toti-freestyler.webp', fullCard: true },
      { id: 'toti-ombre', rarity: 'rare', title: 'Rappeur de l’Ombre', image: 'cards/toti-ombre.webp', fullCard: true },
      { id: 'toti-sage', rarity: 'epique', title: 'Version Sage ?', image: 'cards/toti-sage.webp', fullCard: true },
    ],
  },
  {
    id: 'cliffouman',
    name: 'Cliffouman',
    bio: 'Le Brad Pitt des voyageurs. Tyler Durden, Snatch, la pointe de l’épée.',
    variants: [
      { id: 'cliffouman-solo', rarity: 'peu_commune', title: 'Le Brad Pitt des voyageurs', image: 'cards/cliffouman.webp', fullCard: true },
      { id: 'cliffouman-racli', rarity: 'legendaire', title: 'Cliffouman et sa Racli', image: 'cards/cliffouman-racli.webp', fullCard: true },
      { id: 'cliffouman-gold', rarity: 'mythique', title: 'Le Number One · Gold Edition', image: 'cards/cliffouman-gold.webp', fullCard: true },
    ],
  },
  {
    id: 'famille-lopez',
    name: 'Famille Lopez',
    bio: 'Le clan Lopez au complet : David le très énervé, Joe le chef de clan. Ils promettent de venir seuls, toute la famille surgit des buissons.',
    variants: [
      { who: 'David Lopez', id: 'david-lopez-fureur', rarity: 'commune', title: 'Gitan très très énervé', image: 'cards/david-lopez.webp', fullCard: true },
      { who: 'David Lopez', id: 'david-bodybuilde', rarity: 'peu_commune', title: 'Gitan bodybuildé', image: 'cards/david-bodybuilde.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'David Lopez', id: 'david-repenti', rarity: 'rare', title: 'David Lopez repenti', image: 'cards/david-repenti.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'David Lopez', id: 'david-repenti-gold', rarity: 'mythique', title: 'Repenti · Gold Edition', image: 'cards/david-repenti-gold.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Joe Lopez', id: 'joe-clan', rarity: 'commune', title: 'Chef de clan', image: 'cards/joe-clan.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Joe Lopez', id: 'joe-repenti', rarity: 'peu_commune', title: 'Joe Lopez repenti', image: 'cards/joe-repenti.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Joe Lopez', id: 'joe-repenti-gold', rarity: 'mythique', title: 'Repenti · Gold Edition', image: 'cards/joe-repenti-gold.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Joe Lopez', id: 'joe-cascade', rarity: 'secrete', title: 'L’Élu de la Cascade', image: 'cards/joe-cascade.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'kendji',
    name: 'Kendji Girac',
    bio: 'Du campement aux Zéniths, puis les gros titres. La guitare reste accrochée.',
    variants: [
      { id: 'kendji-depression', rarity: 'commune', title: 'Mode Dépression', image: 'cards/kendji-depression.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'kendji-mure', rarity: 'commune', title: 'Époque Mûre', image: 'cards/kendji-mure.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'kendji-or', rarity: 'peu_commune', title: 'L’Âge d’Or', image: 'cards/kendji-or.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'kendji-gold', rarity: 'legendaire', title: 'Gold Edition', image: 'cards/kendji-gold.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'henoc',
    name: 'Hénoc Cortez',
    bio: 'Toujours prêt à prendre le micro, surtout si la famille Lopez regarde.',
    variants: [
      { id: 'henoc-tele', rarity: 'commune', title: 'Plateau Télé', image: 'cards/henoc-tele.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'henoc-coudz', rarity: 'peu_commune', title: 'Hénoc Cortez et son Coudz', image: 'cards/henoc-coudz.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'henoc-or', rarity: 'legendaire', title: 'Plaqué Or · Golden Edition', image: 'cards/henoc-or.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'henoc-or-fullart', rarity: 'mythique', title: 'Plaqué Or · Golden Full Art', image: 'cards/henoc-or-fullart.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'sandy',
    name: 'Sandy Family',
    bio: 'Chaque semaine son scandale, chaque soir sa boconaise.',
    variants: [
      { id: 'sandy-courses', rarity: 'commune', title: 'Courses & Repentir', image: 'cards/sandy-courses.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'sandy-retour', rarity: 'commune', title: 'Le Retour en Force', image: 'cards/sandy-retour.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'sandy-discours', rarity: 'peu_commune', title: 'Discours Solennel', image: 'cards/sandy-discours.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'sandy-gold', rarity: 'legendaire', title: 'Gold Edition', image: 'cards/sandy-gold.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'sandra',
    name: 'Sandra Baratier',
    bio: 'Ring light, churros et lives jusqu’à 2h du matin.',
    variants: [
      { id: 'sandra-churros', rarity: 'commune', title: 'Churros', image: 'cards/sandra-churros.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'sandra-haul', rarity: 'commune', title: 'Haul', image: 'cards/sandra-haul.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'sandra-live', rarity: 'rare', title: 'Live', image: 'cards/sandra-live.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'sandra-max', rarity: 'secrete', title: 'Ultra Rare Légendaire Maximum ++', image: 'cards/sandra-max.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'aonji',
    name: 'Aonji',
    bio: 'Homme ou femme ? Personne ne sait. Le sourire, lui, est garanti.',
    variants: [
      { id: 'aonji-caravane', rarity: 'commune', title: 'Mystère de la Caravane', image: 'cards/aonji-caravane.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'aonji-chic', rarity: 'peu_commune', title: 'Chic & Mystère', image: 'cards/aonji-chic.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'aonji-vapeur', rarity: 'rare', title: 'Édition Vapeur', image: 'cards/aonji-vapeur.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'aonji-gold', rarity: 'legendaire', title: 'Gold Edition', image: 'cards/aonji-gold.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'famille-duvil',
    name: 'Famille Duvil',
    bio: 'Tiou la reine du live et Lolita la reine des fêtes : plus ça choque, plus les vues grimpent.',
    variants: [
      { who: 'Tiou Duvil', id: 'tiou-live', rarity: 'commune', title: 'Reine du Live', image: 'cards/tiou-live.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Tiou Duvil', id: 'tiou-ultra', rarity: 'mythique', title: 'Ultra Rare · Limited Edition', image: 'cards/tiou-ultra.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Lolita Duvil', id: 'lolita', rarity: 'secrete', title: 'Édition Spéciale · Unique', image: 'cards/lolita.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'louis',
    name: 'Louis Gouyon de Matignon',
    bio: 'Parle mieux voyageur que les voyageurs eux-mêmes.',
    variants: [
      { id: 'louis-voyageur', rarity: 'legendaire', title: 'Parle Mieux Voyageur', image: 'cards/louis-voyageur.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'louis-chapiteau', rarity: 'legendaire', title: 'Bénédiction du Chapiteau', image: 'cards/louis-chapiteau.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'louis-familles', rarity: 'mythique', title: 'Dédicace aux Familles', image: 'cards/louis-familles.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'hommes-terrain',
    name: 'Les Hommes du Terrain',
    bio: 'Sur la place ou sur le terrain, quand ils annoncent la couleur, tout le monde recule.',
    variants: [
      { who: 'Homme de la Place', id: 'place-barbu', rarity: 'epique', title: 'Tu vas repartir mal mon copain', image: 'cards/place-barbu.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Homme de la Place', id: 'place-stand', rarity: 'epique', title: 'Peinture, pinceau et euh… pinceau', image: 'cards/place-stand.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Homme de la Place', id: 'place-moonwalk', rarity: 'secrete', title: 'Moonwalk sur le Terrain', image: 'cards/place-moonwalk.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Homme du Terrain', id: 'terrain', rarity: 'epique', title: 'J’annonce : faut que ça tombe', image: 'cards/terrain.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'mayer',
    name: '100% Mayer',
    bio: 'Short à palmiers, salon cuir beige : 100% authentique.',
    variants: [
      { id: 'mayer', rarity: 'secrete', title: 'Édition Spéciale · Unique', image: 'cards/mayer.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'cherklo',
    name: 'Cherklo',
    bio: 'Petit jeune au calme légendaire. Mythe d’Internet.',
    variants: [
      { id: 'cherklo', rarity: 'secrete', title: 'Édition Spéciale · Unique', image: 'cards/cherklo.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'comi',
    name: 'Les Comis',
    bio: 'Tirés dans tous les boosters, jamais mis dans un deck.',
    variants: [
      { id: 'comi-park', rarity: 'commune', title: 'Comi du Park · Ultra Commune', image: 'cards/comi-park.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'comi-village', rarity: 'rare', title: 'Comi du Village · Jigoubougoula', image: 'cards/comi-village.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'mouchoir',
    name: 'Le Mouchoir',
    bio: 'Carte Objet · Tradition. Impossible de tricher avec la tradition.',
    variants: [
      { id: 'mouchoir', rarity: 'epique', title: 'Carte Objet · Tradition', image: 'cards/mouchoir.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'voyageuses',
    name: 'Voyageuses Anglaises',
    bio: 'Pack Voyageuse Anglaise : Nikita Smith, Miss Drafts et Caroline transforment le camping en palace.',
    variants: [
      { who: 'Nikita Smith', id: 'nikita', rarity: 'legendaire', title: 'Pack Voyageuse Anglaise · Ultra Rare', image: 'cards/nikita.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Miss Drafts', id: 'miss-drafts', rarity: 'legendaire', title: 'Pack Voyageuse Anglaise · Ultra Rare', image: 'cards/miss-drafts.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Caroline', id: 'caroline-new', rarity: 'legendaire', title: 'New Caroline · Ultra Rare', image: 'cards/caroline-new.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Caroline', id: 'caroline-leopard', rarity: 'mythique', title: 'Caroline Léopard · Gold', image: 'cards/caroline-leopard.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'lillie',
    name: 'Modèle… Seigneur !',
    bio: 'Pack Modèle… Seigneur ! Infirmière de garde, de caravane en caravane.',
    variants: [
      { who: 'Lillie', id: 'lillie-infirmiere', rarity: 'epique', title: 'Infirmière de garde · Full Art', image: 'cards/lillie-infirmiere.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'transylvanie',
    name: 'Transylvanie',
    bio: 'Le deck Transylvanie : Sanjana, Patrice et toute la bande.',
    variants: [
      { who: 'Sanjana', id: 'sanjana-selfie', rarity: 'commune', title: 'Reine du Selfie', image: 'cards/sanjana-selfie.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Sanjana', id: 'sanjana-soleil', rarity: 'rare', title: 'Soleil du Sud', image: 'cards/sanjana-soleil.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Sanjana', id: 'sanjana-soiree', rarity: 'legendaire', title: 'Étoile de la Soirée · Ultra Rare', image: 'cards/sanjana-soiree.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Patrice', id: 'patrice-calme', rarity: 'commune', title: 'Le Regard Calme', image: 'cards/patrice-calme.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Patrice', id: 'patrice-nuit', rarity: 'rare', title: 'Le Gentleman de la Nuit', image: 'cards/patrice-nuit.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'steeve',
    name: 'Steeve Michelet',
    bio: 'Influenceur soupirant de type Fée. Il n’a rien à dire, mais il le dit en live.',
    variants: [
      { id: 'steeve-soupir', rarity: 'epique', title: 'Steeve Soupir · Spéciale', image: 'cards/steeve-soupir.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'steeve-survolte', rarity: 'epique', title: 'Steeve Survolté · Spéciale', image: 'cards/steeve-survolte.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'steeve-retro', rarity: 'epique', title: 'Steeve Rétro · Spéciale', image: 'cards/steeve-retro.webp', fullCard: true, ratio: 3 / 4 },
      { id: 'steeve-amour', rarity: 'mythique', title: 'Steeve & son Amour · Full Art Spéciale', image: 'cards/steeve-amour.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
  {
    id: 'team-arc-en-ciel',
    name: 'Team Arc-en-ciel',
    bio: 'Adahi voyage partout avec sa fierté dans le sac. De la France au Cap, la fierté voyage en équipe.',
    variants: [
      { who: 'Adahi', id: 'adahi-fierte', rarity: 'epique', title: 'Adahi Fierté · Spéciale', image: 'cards/adahi-fierte.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Adahi', id: 'adahi-voyageur', rarity: 'epique', title: 'Adahi Voyageur · Spéciale', image: 'cards/adahi-voyageur.webp', fullCard: true, ratio: 3 / 4 },
      { who: 'Adahi & la Team Arc-en-ciel', id: 'adahi-team', rarity: 'secrete', title: 'Ultime · Très Rare', image: 'cards/adahi-team.webp', fullCard: true, ratio: 3 / 4 },
    ],
  },
];

export interface FlatVariant extends Variant {
  characterId: string;
  characterName: string;
}

export const VARIANTS: FlatVariant[] = CHARACTERS.flatMap((c) =>
  c.variants.map((v) => ({ ...v, characterId: c.id, characterName: v.who ?? c.name })),
);

export const VARIANT_BY_ID: Record<string, FlatVariant> = Object.fromEntries(VARIANTS.map((v) => [v.id, v]));
export const CHARACTER_BY_ID: Record<string, Character> = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));

/** Proportions de la carte (largeur / hauteur). */
export const cardRatio = (v: { ratio?: number }) => v.ratio ?? 2 / 3;

/** Finition holographique selon le style de la carte. */
export function cardFinish(v: { title: string; rarity: string }): 'gold' | 'rainbow' | 'normal' {
  if (/gold|plaqu|golden|\bor\b/i.test(v.title)) return 'gold';
  if (/spéciale|unique|ultra|hors cat|rarissime|maximum|limited|cascade|moonwalk/i.test(v.title) || v.rarity === 'secrete') return 'rainbow';
  return 'normal';
}
/** Carte « mystère » : on cache les Mythiques et Secrètes tant qu'on ne les possède pas. */
export const isMysteryRarity = (rarity: string) => rarity === 'mythique' || rarity === 'secrete';
