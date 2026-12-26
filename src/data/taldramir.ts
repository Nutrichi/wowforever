/*
 * De data van de Taldramir-tool op /taldramir/ (Nutri, 23 december 2026). Dezelfde stappen als de addon
 * (addon/Taldramir/Data.lua) en de gids (/guides/raids/taldramir/): verandert er iets, dan in alle drie.
 *
 * De materialen moeten gelijk lopen met NEED in pipeline/site_prices.py van de prijspijplijn: een nieuw
 * materiaal zonder prijs daar staat hier als "niet te koop".
 */

export type Faction = 'alliance' | 'horde';

export interface Place { npc?: string; zone: string; way?: string }

export interface Step {
  /** Sleutel in localStorage: nooit hernoemen, anders is het vinkje van de bezoeker weg. */
  key: string;
  /** Naam uit het spel, blijft Engels. */
  name?: string;
  quest?: number;
  item?: number;
  place?: Place;
  /** Verschilt de plek per factie, dan staat ze hier. */
  places?: Record<Faction, Place>;
  /** Alleen uit de spelbestanden bekend. */
  unknown?: boolean;
}

export interface Part { key: string; name?: string; steps: Step[] }

export interface Material {
  id: number;
  name: string;
  icon: string;
  q: 1 | 2 | 3 | 4;
  /** Aantal voor het vat, voor Prove Your Work en voor de rest van de questreeks. */
  vessel?: number;
  prove?: number;
  quest?: number;
}

export interface Vessel {
  key: string;
  profession: string;
  id: number;
  name: string;
  icon: string;
  reagent: { id: number; name: string; icon: string; dungeon: string };
  materials: Material[];
  /** De brief die de questreeks van de crafter start (Bind on Equip, ook op het veilinghuis). */
  letter: number;
  /** Nodig, maar niet te koop: de sleutel van de zin in i18n/taldramir.ts. */
  extra?: 'x_lumber' | 'x_thread';
}

/** Twee per crafter: een ingeleverd voor het recept, een voor het vat. */
export const reagentCount = 2;
export const leavesCount = 25;

export const parts: Part[] = [
  {
    key: 'seed', name: 'The Seed of the World Tree',
    steps: [
      { key: 'bough', name: 'Twisted Bough of the World Tree', item: 266151, place: { npc: 'Nythus the Dreambound', zone: 'Hyjal Summit' } },
      { key: 'power', name: 'Saturated Power', quest: 94859, place: { npc: 'Noruu', zone: 'Mount Hyjal', way: '68.8 50.5' } },
      { key: 'seeditem', name: 'Seed of the World Tree', item: 266217, place: { zone: 'Mount Hyjal', way: '74.4 36.5' } },
      { key: 'whispers', name: 'Whispers of Power', quest: 94862, place: { npc: 'Noruu', zone: 'Mount Hyjal', way: '68.8 50.5' } },
    ],
  },
  {
    key: 'dens', name: 'The Stormrage Barrow Dens',
    steps: [
      { key: 'commune', name: 'Communing with Dreamers', quest: 94874, place: { npc: 'Elaren Stargrove', zone: 'Moonglade', way: '66.8 59.5' } },
      { key: 'cloud', name: 'The Cloud of Darkness', quest: 95073, place: { npc: 'Zavirax', zone: 'Moonglade', way: '67.0 64.8' } },
      { key: 'sharing', name: 'Sharing Knowledge', quest: 94916, place: { npc: 'Elaren Stargrove', zone: 'Moonglade', way: '66.8 59.5' } },
      { key: 'bookworm', name: 'The Bookworm', quest: 94922, place: { npc: 'Umber', zone: 'Nighthaven', way: '44.8 35.6' } },
      { key: 'thief', name: 'The Book Thief', quest: 95013, place: { npc: 'Umber', zone: 'Nighthaven' } },
    ],
  },
  {
    key: 'deal', name: 'Make a Deal',
    steps: [
      { key: 'leavesquest', name: 'Undying Leaves', quest: 94915, place: { npc: 'Zavirax', zone: 'Moonglade', way: '67.0 64.8' } },
      { key: 'deal', name: 'Make a Deal', quest: 95249, place: { npc: 'Elaren Stargrove', zone: 'Moonglade', way: '66.8 59.5' } },
      {
        key: 'letters', name: 'Letter of Recommendation',
        places: {
          alliance: { npc: 'Azeroth Commerce Authority', zone: 'Redridge Mountains', way: '10.5 72.7' },
          horde: { npc: 'Durotar Supply and Logistics', zone: 'The Barrens', way: '50.0 29.2' },
        },
      },
      { key: 'news', name: 'Delivering the News', quest: 100246, place: { npc: 'Elaren Stargrove', zone: 'Moonglade', way: '66.8 59.5' } },
    ],
  },
  // De zes vaten staan hier ook in de lijst; de component zet ze ertussen.
  {
    key: 'vessels',
    steps: [
      { key: 'leavesdone', name: 'Undying Leaves', quest: 94915, place: { npc: 'Zavirax', zone: 'Moonglade', way: '67.0 64.8' } },
      { key: 'prep', name: 'Necessary Preparations', quest: 95057, place: { npc: 'Elaren Stargrove', zone: 'Moonglade', way: '66.8 59.5' } },
    ],
  },
  {
    key: 'finale',
    steps: [
      { key: 'ritual', name: "Nordrassil's Hope", item: 271789, place: { npc: 'Elaren Stargrove', zone: 'Moonglade', way: '66.8 59.5' }, unknown: true },
      { key: 'archimonde', name: "Archimonde's Fall", unknown: true },
      { key: 'wildking', name: 'Taldramir, the Whispering Wood', item: 266153, place: { npc: 'The Wild King', zone: 'Hyjal Summit' }, unknown: true },
    ],
  },
];

export const vessels: Vessel[] = [
  {
    key: 'v-alchemy', profession: 'Alchemy', id: 266144, letter: 268605, name: 'Blessed Moonwell Water', icon: 'inv_potion_17',
    reagent: { id: 266138, name: 'Peculiar Fungus', icon: 'spell_druid_wildmushroom_frenzy', dungeon: 'Blackmaw Hold' },
    materials: [
      { id: 13468, name: 'Black Lotus', icon: 'inv_misc_herb_blacklotus', q: 2, vessel: 12 },
      { id: 13463, name: 'Dreamfoil', icon: 'inv_misc_herb_dreamfoil', q: 1, vessel: 32 },
      { id: 13444, name: 'Major Mana Potion', icon: 'inv_potion_76', q: 1, prove: 5 },
      { id: 9187, name: 'Elixir of Greater Agility', icon: 'inv_potion_94', q: 1, prove: 2 },
      { id: 5996, name: 'Draught of Water Breathing', icon: 'inv_potion_17', q: 1, prove: 3 },
    ],
  },
  {
    key: 'v-blacksmithing', profession: 'Blacksmithing', id: 266145, letter: 268606, name: 'Dark Iron Brazier', icon: 'achievement_dungeon_blackrockcaverns',
    reagent: { id: 266139, name: "Incendius' Fury", icon: 'ability_creature_cursed_01', dungeon: 'Blackrock Depths' },
    materials: [
      { id: 12360, name: 'Arcanite Bar', icon: 'inv_misc_stonetablet_05', q: 2, vessel: 12 },
      { id: 11371, name: 'Dark Iron Bar', icon: 'inv_ingot_mithril', q: 1, vessel: 8, quest: 20 },
      { id: 16206, name: 'Arcanite Rod', icon: 'inv_staff_19', q: 1, prove: 1 },
      { id: 7945, name: 'Big Black Mace', icon: 'inv_mace_15', q: 2, prove: 1 },
      { id: 12644, name: 'Dense Grinding Stone', icon: 'inv_stone_grindingstone_05', q: 1, prove: 10 },
    ],
  },
  {
    key: 'v-enchanting', profession: 'Enchanting', id: 266146, letter: 268607, name: 'Wisplight Lantern', icon: 'inv_misc_trinket6oih_lanterna3',
    reagent: { id: 266140, name: 'Scholomance Ritual Candle', icon: 'inv_helm_misc_candle_a_01', dungeon: 'Scholomance' },
    materials: [
      { id: 20725, name: 'Nexus Crystal', icon: 'inv_enchant_shardnexuslarge', q: 4, vessel: 12 },
      { id: 16203, name: 'Greater Eternal Essence', icon: 'inv_enchant_essenceeternallarge', q: 2, vessel: 8 },
      { id: 12810, name: 'Enchanted Leather', icon: 'inv_misc_rune_05', q: 1, prove: 8 },
      { id: 12655, name: 'Enchanted Thorium Bar', icon: 'inv_ingot_eternium', q: 1, prove: 8 },
      { id: 16204, name: 'Illusion Dust', icon: 'inv_enchant_dustillusion', q: 1, quest: 4 },
    ],
  },
  {
    key: 'v-engineering', profession: 'Engineering', id: 266147, letter: 268608, name: "Moongazer's Lens", icon: 'inv_engineering_90_scope_blue',
    reagent: { id: 266141, name: 'Radiant Power Crystal', icon: 'inv_jewelcrafting_70_songcrystal', dungeon: "The Shaper's Terrace" },
    materials: [
      { id: 16006, name: 'Delicate Arcanite Converter', icon: 'inv_gizmo_07', q: 1, vessel: 12 },
      { id: 16000, name: 'Thorium Tube', icon: 'inv_gizmo_pipe_04', q: 1, vessel: 4, prove: 3, quest: 2 },
      { id: 7191, name: 'Fused Wiring', icon: 'inv_misc_gear_03', q: 1, vessel: 5, quest: 3 },
      { id: 15846, name: 'Salt Shaker', icon: 'inv_egg_05', q: 1, prove: 1 },
      { id: 18641, name: 'Dense Dynamite', icon: 'inv_misc_bomb_06', q: 1, prove: 5 },
      { id: 15992, name: 'Dense Blasting Powder', icon: 'inv_misc_ammo_gunpowder_01', q: 1, quest: 6 },
      { id: 11184, name: 'Blue Power Crystal', icon: 'inv_misc_gem_sapphire_03', q: 1, quest: 1 },
      { id: 11186, name: 'Red Power Crystal', icon: 'inv_misc_gem_ruby_03', q: 1, quest: 1 },
      { id: 11188, name: 'Yellow Power Crystal', icon: 'inv_misc_gem_topaz_02', q: 1, quest: 1 },
    ],
  },
  {
    key: 'v-leatherworking', profession: 'Leatherworking', id: 266149, letter: 268609, name: 'Drums of Glory', icon: 'inv_misc_drum_01',
    reagent: { id: 266142, name: 'Smoldering Hide of the Beast', icon: 'inv_misc_leatherfelhide', dungeon: 'Upper Blackrock Spire' },
    materials: [
      { id: 15407, name: 'Cured Rugged Hide', icon: 'inv_misc_pelt_bear_03', q: 1, vessel: 12, prove: 1 },
      { id: 8170, name: 'Rugged Leather', icon: 'inv_misc_leatherscrap_02', q: 1, vessel: 48 },
      { id: 15564, name: 'Rugged Armor Kit', icon: 'inv_misc_armorkit_09', q: 1, prove: 4 },
      { id: 8197, name: 'Nightscape Boots', icon: 'inv_boots_05', q: 2, prove: 1 },
    ],
    extra: 'x_lumber',
  },
  {
    key: 'v-tailoring', profession: 'Tailoring', id: 266150, letter: 268610, name: 'Shroud of Stars', icon: 'inv_fabric_celestial_cloth',
    reagent: { id: 266143, name: 'Hexxed Cloth', icon: 'inv_tailoring_common_cloth_violet_common-cloth', dungeon: 'Sunken Temple' },
    materials: [
      { id: 14342, name: 'Mooncloth', icon: 'inv_fabric_moonrag_01', q: 1, vessel: 12 },
      { id: 14048, name: 'Bolt of Runecloth', icon: 'inv_fabric_purplefire_02', q: 1, vessel: 32, prove: 10 },
      { id: 10041, name: 'Dreamweave Circlet', icon: 'inv_crown_01', q: 3, prove: 1 },
      { id: 13856, name: 'Runecloth Belt', icon: 'inv_belt_15', q: 2, prove: 1 },
    ],
    extra: 'x_thread',
  },
];

export const need = (m: Material) => (m.vessel ?? 0) + (m.prove ?? 0) + (m.quest ?? 0);

/** Huisnummers van Blizzard, zoals HOUSES in de pijplijn. */
export const rulesets = [
  { id: 'normal', name: 'Normal', alliance: 111, horde: 114 },
  { id: 'pvp', name: 'PvP', alliance: 110, horde: 113 },
  { id: 'rp', name: 'RP', alliance: 119, horde: 120 },
  { id: 'rppvp', name: 'RP-PvP', alliance: 123, horde: 124 },
  { id: 'hardcore', name: 'Hardcore', alliance: 112, horde: 115 },
];

export const pricesUrl = 'https://raw.githubusercontent.com/Nutrichi/wowforever-ah-data/main/state/site-prices.json';
