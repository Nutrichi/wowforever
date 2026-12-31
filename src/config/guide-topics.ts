/*
 * De zes onderwerpen van /guides/ (Nutri, 22 december 2026: "Ok, go with a mix of B and C").
 * De hub toont ze als kaart met beeld; achter elke kaart staat een eigen pagina: dungeons en
 * raids met beelden, de andere als tabel met een menu ernaast.
 *
 * De gidsen zelf (sleutel, beeld, levels) blijven in config/guides-hub.ts, want de app leest
 * die indeling. Een gids die daar staat maar hier in geen enkel onderwerp, laat de build
 * falen (lib/guide-topics.ts), zodat een nieuwe gids nooit onvindbaar is.
 */

import { hubCategories } from './guides-hub';

export type TopicKey = 'leveling' | 'dungeons' | 'raids' | 'collections' | 'world' | 'gold';
export type GroupKey =
  | 'routes' | 'addons'
  | 'band13' | 'band28' | 'band40' | 'band55'
  | 'raids' | 'ready'
  | 'collect' | 'handy'
  | 'travel' | 'events' | 'ways'
  | 'gold' | 'features';

export type Topic = {
  key: TopicKey;
  image: string;
  /** Beelden (dungeons, raids) of een tabel. */
  view: 'pictures' | 'table';
  /** De vier gidsen op de kaart van de hub. */
  featured: string[];
  groups: { key: GroupKey; cards: string[] }[];
};

/** De banden van de dungeons, op het laagste level. Een nieuwe dungeon valt vanzelf in zijn band. */
export const dungeonBands: { key: GroupKey; from: number; to: number }[] = [
  { key: 'band13', from: 1, to: 27 },
  { key: 'band28', from: 28, to: 39 },
  { key: 'band40', from: 40, to: 54 },
  { key: 'band55', from: 55, to: 60 },
];

const dungeonCards = hubCategories
  .flatMap((category) => category.cards)
  .filter((card) => card.key.startsWith('dungeons/'));

export const topics: Topic[] = [
  {
    key: 'leveling',
    image: '2026-11-14-wow-forever-riverglades-farholde-keep.jpg',
    view: 'table',
    featured: ['zephras-isle', 'leveling/skyborne-druid-1-6', 'riverglades', 'experience'],
    groups: [
      { key: 'routes', cards: ['zephras-isle', 'leveling/skyborne-druid-1-6', 'riverglades', 'experience', '/routes'] },
      {
        key: 'addons',
        cards: [
          '/compare/leveling-addons-forever', 'journey', '/compare/restedxp-vs-journey', '/compare/journey-vs-zygor',
          '/compare/journey-vs-joana', '/compare/restedxp-vs-zygor', '/compare/free-vs-premium', '/compare/dungeon-vs-questing',
        ],
      },
    ],
  },
  {
    key: 'dungeons',
    image: '2026-10-20-wow-forever-kroldok-stronghold-gate.jpg',
    view: 'pictures',
    featured: ['dungeons/kroldok-stronghold', 'dungeons/dire-maul-north', 'dungeons/city-of-dalaran', 'dungeons/blackrock-depths'],
    groups: dungeonBands.map((band) => ({
      key: band.key,
      cards: dungeonCards
        .filter((card) => {
          const min = Number(card.levels?.split('-')[0]);
          return min >= band.from && min <= band.to;
        })
        .map((card) => card.key),
    })),
  },
  {
    key: 'raids',
    image: '2026-10-21-wow-forever-raids-hyjal-summit-tower.jpg',
    view: 'pictures',
    featured: ['raids/onyxias-lair', 'raids/barrow-deeps', 'raids/hyjal-summit', 'raids/taldramir'],
    groups: [
      { key: 'raids', cards: ['raids/onyxias-lair', 'raids/barrow-deeps', 'raids/hyjal-summit'] },
      { key: 'ready', cards: ['raids/tier-1', 'dungeon-set-2', 'raids/taldramir', 'raids/quelshalla', 'raid-consumables', 'arcanums', 'spell-pierce'] },
    ],
  },
  {
    key: 'collections',
    image: '2026-11-10-wow-forever-undead-paladin-mount.jpg',
    view: 'table',
    featured: ['pets', 'mounts', 'riding', 'library-books'],
    groups: [
      { key: 'collect', cards: ['pets', 'mounts', 'riding', 'library-books'] },
      { key: 'handy', cards: ['night-watchmans-torch', 'cozy-sleeping-bag'] },
    ],
  },
  {
    key: 'world',
    image: '2026-10-12-wow-forever-stormwind-harbor.jpg',
    view: 'table',
    featured: ['flight-paths', 'capital-city-travel', 'barbershops', 'biomes'],
    groups: [
      { key: 'travel', cards: ['flight-paths', 'capital-city-travel', 'barbershops', 'biomes'] },
      { key: 'events', cards: ['winter-veil', 'darkmoon-faire'] },
      { key: 'ways', cards: ['/forever', 'races-and-classes', 'rulesets', 'hardcore', 'pvp', 'warsong-gulch', 'arathi-basin'] },
    ],
  },
  {
    key: 'gold',
    image: '2026-09-27-wow-forever-black-market-agents.jpg',
    view: 'table',
    featured: ['gold-farming', 'bmah', 'camping', 'engineering-specializations'],
    groups: [
      { key: 'gold', cards: ['gold-farming', 'bmah', 'tarnished-undermine-reals'] },
      { key: 'features', cards: ['camping', 'engineering-specializations', 'leatherworking-specializations', 'built-in-ui-tools', 'item-suffixes'] },
    ],
  },
];

/** Pagina's zonder eigen kaart, met de kaart waar ze bij horen (chips en broodkruimel). */
export const topicAlias: Record<string, string> = {
  'dungeons/blackrock-spire': 'dungeons/lower-blackrock-spire',
};

/** Meest gelezen, uit Search Console van 22 december 2026. Een sleutel met / staat buiten /guides/. */
export const mostRead = ['flight-paths', 'pets', 'dungeons/kroldok-stronghold', 'dungeons/dire-maul-north', '/classes/mage/portals'];

/** Wat er nu loopt. Verschijnt en verdwijnt vanzelf op `from` en `until`: bij het bouwen, en in de browser met een script. */
export const onNow: { key: string; from: string; until: string }[] = [
  { key: 'winter-veil', from: '2026-12-15T00:00:00Z', until: '2027-01-02T04:00:00Z' },
  // Darkmoon Faire: de data uit de gids zelf (guides/darkmoon-faire.md).
  { key: 'darkmoon-faire', from: '2027-01-04T00:00:00Z', until: '2027-01-10T22:00:00Z' },
  { key: 'darkmoon-faire', from: '2027-02-08T00:00:00Z', until: '2027-02-14T22:00:00Z' },
  { key: 'darkmoon-faire', from: '2027-03-08T00:00:00Z', until: '2027-03-14T22:00:00Z' },
  { key: 'darkmoon-faire', from: '2027-04-05T00:00:00Z', until: '2027-04-11T21:00:00Z' },
];
