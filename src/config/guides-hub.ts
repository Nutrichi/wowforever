/*
 * De hub /guides/ als kaarten per categorie (Nutri, 10 oktober 2026: "Do
 * everything except for 3"). Een nieuwe gids komt hier bij, in de juiste
 * categorie, met een omschrijving in i18n/guides-hub.ts. De tekst bovenaan en
 * de frontmatter blijven in pages/<taal>/guides.md.
 *
 * `key` is het taalloze pad van de pagina zonder `guides/` ervoor (`camping`,
 * `dungeons/gnomeregan`), of een sectie buiten /guides/ met `/` ervoor
 * (`/classes`). Het beeld is een bestand uit src/assets/posts; zonder beeld
 * krijgt de kaart de gestreepte plek uit de handoff (§4.1).
 */

export type HubCard = {
  key: string;
  /** Titel uit i18n (`card...`); anders de korte naam van de pagina. */
  label?: 'cardDungeons' | 'cardLeveling' | 'cardRoutes' | 'cardClasses' | 'cardTradeskills' | 'cardReputations' | 'cardForever';
  image?: string;
  levels?: string;
  isNew?: boolean;
  /** Een reeks pagina's op één kaart, zoals de vijf delen van de Skyborne-route. */
  parts?: string[];
};

export type HubCategory = {
  key: 'dungeons' | 'leveling' | 'classes' | 'collections' | 'world' | 'items' | 'more';
  cards: HubCard[];
  /** Telt niet mee in het aantal gidsen: verwijzingen naar andere secties. */
  external?: boolean;
};

export const hubCategories: HubCategory[] = [
  {
    key: 'leveling',
    cards: [
      {
        key: 'leveling/skyborne-druid-1-6',
        label: 'cardLeveling',
        image: '2026-09-28-wow-forever-skyborne-above-the-clouds.jpg',
        levels: '1-16',
        parts: [
          'leveling/skyborne-druid-1-6',
          'leveling/skyborne-druid-6-10',
          'leveling/skyborne-druid-10-13',
          'leveling/skyborne-druid-13-14',
          'leveling/skyborne-druid-14-16',
        ],
      },
      // De walkthrough van het startgebied van de Skyborne (Nutri, 20 oktober 2026).
      { key: 'zephras-isle', image: '2026-10-20-wow-forever-zephras-isle-thendal-village.jpg', levels: '1-13', isNew: true },
      // De zonegids van de Riverglades (Nutri, 14 november 2026: "update / create guides").
      { key: 'riverglades', image: '2026-11-14-wow-forever-riverglades-farholde-keep.jpg', levels: '36-44', isNew: true },
      { key: 'experience', image: '2026-10-14-wow-forever-camp-tent-and-sleeping-bag.jpg' },
      { key: '/routes', label: 'cardRoutes', image: '2026-09-17-wow-forever-dustwallow-marsh.jpg' },
      // De vergelijkingen (Nutri, 19 oktober 2026: "on this overview page I also miss the comparison posts").
      // De pagina over Journey (Nutri, 22 oktober 2026: gevonden worden op "journey wow forever addon").
      { key: 'journey', image: '2026-10-19-wow-forever-journey-code-nutri.jpg' },
      { key: '/compare/leveling-addons-forever', image: '2026-10-19-wow-forever-journey-guide-menu.png' },
      { key: '/compare/restedxp-vs-journey', image: '2026-10-19-wow-forever-journey-guide-panel.png' },
      { key: '/compare/journey-vs-zygor', image: '2026-10-19-wow-forever-journey-vendor-step.png' },
      { key: '/compare/journey-vs-joana', image: '2026-10-19-wow-forever-journey-skip-quest.png' },
      { key: '/compare/restedxp-vs-zygor', image: '2026-10-04-wow-forever-leveling-alone-in-durotar.jpg' },
      { key: '/compare/free-vs-premium', image: '2026-10-14-wow-forever-quest-log-colors.jpg' },
      { key: '/compare/dungeon-vs-questing', image: '2026-10-04-wow-forever-players-queue-for-a-quest-in-a-cave.jpg' },
    ],
  },
  {
    key: 'dungeons',
    cards: [
      // Het overzicht met de levelband van alle dungeons, sinds 19 oktober 2026 als eerste rij.
      { key: 'dungeons', label: 'cardDungeons', image: '2026-10-04-wow-forever-group-fights-in-stratholme.jpg', levels: '9-60' },
      // De drie raids van 9 december (Nutri, 7 december 2026: "Update and create new guides").
      { key: 'raids/onyxias-lair', image: '2026-10-21-wow-forever-raids-onyxias-lair.jpg', levels: '60', isNew: true },
      { key: 'raids/barrow-deeps', image: '2026-10-21-wow-forever-raids-barrow-deeps-ice-cave.jpg', levels: '60', isNew: true },
      { key: 'raids/hyjal-summit', image: '2026-10-21-wow-forever-raids-hyjal-summit-tower.jpg', levels: '60', isNew: true },
      // Tier 1-tokens: baas, quest en items per token (Nutri, 25 december 2026).
      { key: 'raids/tier-1', image: '2026-12-03-wow-forever-raids-go-live.jpg', levels: '60', isNew: true },
      // Taldramir, de legendary staf voor healers, elke stap (Nutri, 21 december 2026).
      { key: 'raids/taldramir', image: '2026-12-03-wow-forever-taldramir-staff.jpg', levels: '60', isNew: true },
      // Quel'Shalla, de geheime quest uit de Barrow Deeps (Nutri, 22 december 2026).
      { key: 'raids/quelshalla', image: '2026-10-21-wow-forever-raids-barrow-deeps-webs.jpg', levels: '60', isNew: true },
      // Dungeon Set 2 (Nutri, 28 november 2026: "5 is super important. It needs to be in depth and very good.").
      { key: 'dungeon-set-2', image: '2026-10-10-wow-forever-library-scourge-undead-menace.jpg', levels: '58-60', isNew: true },
      // Volgorde en levels uit het dungeonoverzicht van Wowhead (Nutri, 13 november 2026).
      { key: 'dungeons/hall-of-thanes', image: '2026-09-28-wow-forever-hall-of-thanes-entrance.jpg', levels: '13-18', isNew: true },
      { key: 'dungeons/ragefire-chasm', image: '2026-10-03-wow-forever-ragefire-chasm-taragaman.jpg', levels: '13-18' },
      { key: 'dungeons/ruins-of-lordaeron', image: '2026-09-28-wow-forever-ruins-of-lordaeron-entrance.jpg', levels: '15-20', isNew: true },
      { key: 'dungeons/wailing-caverns', image: '2026-10-03-wow-forever-wailing-caverns-entrance.jpg', levels: '15-25' },
      { key: 'dungeons/the-deadmines', image: '2026-10-03-wow-forever-deadmines-entrance-portal.jpg', levels: '18-23' },
      { key: 'dungeons/shadowfang-keep', image: '2026-10-03-wow-forever-shadowfang-keep-entrance-portal.jpg', levels: '22-30' },
      { key: 'dungeons/the-stockade', image: '2026-10-03-wow-forever-stockade-entrance-portal.jpg', levels: '22-30' },
      { key: 'dungeons/excavation-site-wetlands', image: '2026-10-03-wow-forever-excavation-site-entrance.jpg', levels: '24-29', isNew: true },
      { key: 'dungeons/blackfathom-deeps', image: '2026-10-03-wow-forever-blackfathom-deeps-entrance-portal.jpg', levels: '24-32' },
      { key: 'dungeons/city-of-dalaran', image: '2026-09-29-wow-forever-dalaran-at-sunset.jpg', levels: '28-33', isNew: true },
      { key: 'dungeons/scarlet-monastery-graveyard', image: '2026-10-07-wow-forever-scarlet-crusade-set.jpg', levels: '28-38' },
      { key: 'dungeons/gnomeregan', image: '2026-10-03-wow-forever-gnomeregan-front-entrance.jpg', levels: '29-38' },
      { key: 'dungeons/scarlet-monastery-library', image: '2026-10-07-wow-forever-chain-of-the-scarlet-crusade-pieces.jpg', levels: '29-39' },
      { key: 'dungeons/razorfen-kraul', image: '2026-10-03-wow-forever-razorfen-kraul-entrance.jpg', levels: '30-40' },
      { key: 'dungeons/scarlet-monastery-armory', image: '2026-10-03-wow-forever-scarlet-monastery-armory.jpg', levels: '32-42' },
      { key: 'dungeons/the-drowned-city', image: '2026-10-20-wow-forever-drowned-city-coast.jpg', levels: '35-40', isNew: true },
      { key: 'dungeons/scarlet-monastery-cathedral', image: '2026-10-03-wow-forever-scarlet-monastery-cathedral.jpg', levels: '35-45' },
      { key: 'dungeons/kroldok-stronghold', image: '2026-10-20-wow-forever-kroldok-stronghold-gate.jpg', levels: '40-45', isNew: true },
      { key: 'dungeons/razorfen-downs', image: '2026-10-03-wow-forever-razorfen-downs-entrance.jpg', levels: '40-50' },
      { key: 'dungeons/uldaman', levels: '42-52' },
      { key: 'dungeons/zul-farrak', image: '2026-10-27-wow-forever-zul-farrak-map.jpg', levels: '44-54' },
      { key: 'dungeons/maraudon', levels: '45-57' },
      { key: 'dungeons/alcaz-prison', image: '2026-10-20-wow-forever-alcaz-prison-naga.jpg', levels: '48-53', isNew: true },
      { key: 'dungeons/sunken-temple', levels: '50-60', isNew: true },
      { key: 'dungeons/blackrock-depths', levels: '52-60', isNew: true },
      { key: 'dungeons/blackmaw-hold', image: '2026-10-20-wow-forever-blackmaw-hold-furbolg.jpg', levels: '55-60', isNew: true },
      { key: 'dungeons/lower-blackrock-spire', levels: '55-60', isNew: true },
      { key: 'dungeons/shapers-terrace', image: '2026-10-20-wow-forever-shapers-terrace-entrance.jpg', levels: '58-60', isNew: true },
      { key: 'dungeons/upper-blackrock-spire', levels: '58-60', isNew: true },
      { key: 'dungeons/dire-maul-east', levels: '58-60', isNew: true },
      { key: 'dungeons/dire-maul-west', levels: '58-60', isNew: true },
      { key: 'dungeons/dire-maul-north', image: '2026-11-28-wow-forever-dire-maul-gordok-ogre.jpg', levels: '58-60', isNew: true },
      { key: 'dungeons/scholomance', image: '2026-10-10-wow-forever-library-necromancy-101.jpg', levels: '58-60', isNew: true },
      { key: 'dungeons/stratholme-living', image: '2026-10-04-wow-forever-group-fights-in-stratholme.jpg', levels: '58-60', isNew: true },
      { key: 'dungeons/stratholme-undead', levels: '58-60', isNew: true },
    ],
  },
  {
    key: 'classes',
    /* Since 18 November 2026 the class guides live on the class pages (Nutri: "everything class related
       should also be put in the new page of the class"); the hub only links to the nine classes. */
    external: true,
    cards: [
      { key: '/classes', label: 'cardClasses', image: '2026-10-05-wow-forever-character-creation-hd-portraits.jpg' },
      { key: '/classes/druid', image: '2026-10-06-wow-forever-feral-druid-cat-art.jpg' },
      { key: '/classes/hunter', image: '2026-10-19-wow-forever-night-elf-hunter-and-wolf.jpg' },
      { key: '/classes/mage', image: '2026-10-01-wow-forever-dwarf-in-the-snow.jpg' },
      { key: '/classes/paladin', image: '2026-10-18-wow-forever-dwarf-paladin-holy-light.jpg' },
      { key: '/classes/priest', image: '2026-10-21-wow-forever-shadow-priest-build.jpg' },
      { key: '/classes/rogue', image: '2026-10-27-wow-forever-poisons-window.jpg' },
      { key: '/classes/shaman', image: '2026-10-24-wow-forever-shaman-enhancement-build.jpg' },
      { key: '/classes/warlock', image: '2026-10-16-wow-forever-troll-warlock-casting.jpg' },
      { key: '/classes/warrior', image: '2026-10-18-wow-forever-dwarf-warrior-two-weapons.jpg' },
      { key: 'races-and-classes', image: '2026-10-05-wow-forever-character-creation-hd-portraits.jpg' },
    ],
  },
  {
    key: 'collections',
    cards: [
      { key: 'pets', image: '2026-09-30-wow-forever-sewer-beast-raid.jpg' },
      { key: 'mounts', image: '2026-09-23-wow-forever-pack-kodo-vendor.jpg' },
      // Rijden: trainers, kosten, gratis eerste mount (27 november 2026).
      { key: 'riding', image: '2026-11-13-wow-forever-skyborne-riding-trainer.jpg', isNew: true },
    ],
  },
  {
    key: 'world',
    cards: [
      // De algemene pagina over WoW Forever, met de tijdlijn (Nutri, 19 oktober 2026).
      { key: '/forever', label: 'cardForever', image: '2026-09-17-wow-forever-cinematic-hunter-and-bear.jpg' },
      // De rulesets (27 oktober 2026).
      { key: 'rulesets', image: '2026-09-21-wow-forever-ruleset-hero.jpg' },
      // Hardcore: regels, overleven, uitwegen per class, RestedXP (Nutri, 16 december 2026).
      { key: 'hardcore', image: '2026-09-21-wow-forever-ruleset-selection.png', isNew: true },
      // PvP: Rank Points, Honor, ranks, battlegrounds (9 november 2026).
      { key: 'pvp', image: '2026-10-07-wow-forever-alterac-valley-pvp.jpg', isNew: true },
      // De twee klassieke battlegrounds (Nutri, 30 december 2026).
      { key: 'warsong-gulch', image: '2026-09-21-wow-forever-ashenvale.jpg', isNew: true },
      { key: 'arathi-basin', image: '2026-10-07-wow-forever-pvp-pane.jpg', isNew: true },
      // Feast of Winter Veil: quests, recepten, cadeaus, pets (15 december 2026).
      { key: 'winter-veil', image: '2026-10-31-wow-forever-dun-morogh-snow.jpg', isNew: true },
      // Darkmoon Faire: data, Sayge, tickets, decks (10 november 2026).
      { key: 'darkmoon-faire', image: '2026-11-09-wow-forever-darkmoon-faire-sayge.jpg', isNew: true },
      { key: 'flight-paths', image: '2026-09-28-wow-forever-flight-and-ship-routes-map.jpg' },
      // Reizen tussen de hoofdsteden (16 november 2026).
      { key: 'capital-city-travel', image: '2026-10-12-wow-forever-stormwind-harbor.jpg', isNew: true },
      // Kappers: elke plek en wat je kunt veranderen (20 november 2026).
      { key: 'barbershops', image: '2026-10-12-wow-forever-tauren-gnome-dwarf-armor.jpg', isNew: true },
      // Goud farmen: elke farm per level, met de Zul'Farrak-video van Nutri (Nutri, 20 december 2026).
      { key: 'gold-farming', image: '2026-12-01-wow-forever-wetlands-thelgen-rock.jpg', isNew: true },
      { key: 'camping', image: '2026-09-29-wow-forever-camp-in-teldrassil.jpg' },
      { key: 'built-in-ui-tools', image: '2026-10-30-wow-forever-damage-meter-option.jpg', isNew: true },
      { key: 'bmah', image: '2026-09-27-wow-forever-black-market-agents.jpg' },
      // Engineering-specialisaties (17 november 2026).
      { key: 'engineering-specializations', image: '2026-10-03-wow-forever-gnomeregan-front-entrance.jpg', isNew: true },
      // Leatherworking-specialisaties en Tarnished Undermine Reals (31 december 2026).
      { key: 'leatherworking-specializations', image: '2026-12-02-wow-forever-merchant-camp-crates.jpg', isNew: true },
      { key: 'tarnished-undermine-reals', image: '2026-10-07-wow-forever-booty-bay-harbour.jpg', isNew: true },
    ],
  },
  {
    key: 'items',
    cards: [
      // Biomes: wat ze doen, de items en het biome van elk gebied (Nutri, 1 december 2026).
      // Raidconsumables: wat stapelt, elixirgroepen, cooldowns (6 december 2026).
      // Item suffixes: de 49 willekeurige suffixes, nieuw, veranderd, gelijk en weg (Nutri, 8 december 2026).
      { key: 'item-suffixes', image: '2026-10-03-wow-forever-scarlet-monastery-armory.jpg', isNew: true },
      { key: 'raid-consumables', image: '2026-09-29-wow-forever-cooking-at-a-campfire.jpg', isNew: true },
      // Arcanums en Spell Pierce (Nutri, 30 december 2026).
      { key: 'arcanums', image: '2026-10-03-wow-forever-books-on-a-library-shelf.jpg', isNew: true },
      { key: 'spell-pierce', image: '2026-10-19-wow-forever-mage-casting-in-razorfen-kraul.jpg', isNew: true },
      { key: 'biomes', image: '2026-09-17-wow-forever-dustwallow-marsh.jpg', isNew: true },
      { key: 'library-books', image: '2026-10-06-wow-forever-library-reading-table.jpg' },
      { key: 'night-watchmans-torch', image: '2026-10-09-wow-forever-night-watchmans-torch.jpg' },
      { key: 'cozy-sleeping-bag', image: '2026-09-22-wow-forever-cozy-sleeping-bag.jpg' },
    ],
  },
  {
    key: 'more',
    external: true,
    cards: [
      { key: '/tradeskills', label: 'cardTradeskills', image: '2026-09-21-wow-forever-campfire.jpg' },
      { key: '/reputations', label: 'cardReputations' },
    ],
  },
];

export type HubDungeon = {
  name: string;
  min: number;
  max: number;
  /** Pad onder /guides/ als de dungeon een eigen gids heeft. */
  key?: string;
  isNew?: boolean;
};

/*
 * Alle dungeons van Forever, voor de levelband in de app. De levels komen van de kaarten
 * hierboven (22 december 2026): ze stonden er apart bij, en liepen bij achttien dungeons achter.
 */
const levelsOf = (key: string) => {
  const levels = hubCategories.flatMap((category) => category.cards).find((card) => card.key === key)?.levels;
  const [min, max] = (levels ?? '').split('-').map(Number);
  if (!min || !max) throw new Error(`Geen levels op de kaart van ${key}`);
  return { min, max };
};

const dungeonNames: { name: string; key: string; isNew?: boolean }[] = [
  { name: 'Ragefire Chasm', key: 'dungeons/ragefire-chasm' },
  { name: 'The Hall of Thanes', key: 'dungeons/hall-of-thanes', isNew: true },
  { name: 'Ruins of Lordaeron', key: 'dungeons/ruins-of-lordaeron', isNew: true },
  { name: 'Wailing Caverns', key: 'dungeons/wailing-caverns' },
  { name: 'The Deadmines', key: 'dungeons/the-deadmines' },
  { name: 'Shadowfang Keep', key: 'dungeons/shadowfang-keep' },
  { name: 'Blackfathom Deeps', key: 'dungeons/blackfathom-deeps' },
  { name: 'Excavation Site: Wetlands', key: 'dungeons/excavation-site-wetlands', isNew: true },
  { name: 'The Stockade', key: 'dungeons/the-stockade' },
  { name: 'City of Dalaran', key: 'dungeons/city-of-dalaran', isNew: true },
  { name: 'Razorfen Kraul', key: 'dungeons/razorfen-kraul' },
  { name: 'Gnomeregan', key: 'dungeons/gnomeregan' },
  { name: 'The Drowned City', key: 'dungeons/the-drowned-city', isNew: true },
  { name: 'Scarlet Monastery: Graveyard', key: 'dungeons/scarlet-monastery-graveyard' },
  { name: 'Scarlet Monastery: Library', key: 'dungeons/scarlet-monastery-library' },
  { name: 'Scarlet Monastery: Armory', key: 'dungeons/scarlet-monastery-armory' },
  { name: 'Scarlet Monastery: Cathedral', key: 'dungeons/scarlet-monastery-cathedral' },
  { name: 'Razorfen Downs', key: 'dungeons/razorfen-downs' },
  { name: "Krol'dok Stronghold", key: 'dungeons/kroldok-stronghold', isNew: true },
  { name: 'Uldaman', key: 'dungeons/uldaman' },
  { name: "Zul'Farrak", key: 'dungeons/zul-farrak' },
  { name: 'Maraudon', key: 'dungeons/maraudon' },
  { name: 'Alcaz Prison', key: 'dungeons/alcaz-prison', isNew: true },
  { name: 'Sunken Temple', key: 'dungeons/sunken-temple' },
  { name: 'Blackrock Depths', key: 'dungeons/blackrock-depths' },
  { name: 'Dire Maul: East', key: 'dungeons/dire-maul-east' },
  { name: 'Dire Maul: West', key: 'dungeons/dire-maul-west' },
  { name: 'Dire Maul: North', key: 'dungeons/dire-maul-north' },
  { name: 'Blackmaw Hold', key: 'dungeons/blackmaw-hold', isNew: true },
  { name: "Shaper's Terrace", key: 'dungeons/shapers-terrace', isNew: true },
  { name: 'Lower Blackrock Spire', key: 'dungeons/lower-blackrock-spire' },
  { name: 'Scholomance', key: 'dungeons/scholomance' },
  { name: 'Stratholme: Living', key: 'dungeons/stratholme-living' },
  { name: 'Stratholme: Undead', key: 'dungeons/stratholme-undead' },
  { name: 'Upper Blackrock Spire', key: 'dungeons/upper-blackrock-spire' },
];

export const hubDungeons: HubDungeon[] = dungeonNames
  .map((dungeon) => ({ ...dungeon, ...levelsOf(dungeon.key) }))
  .sort((a, b) => a.min - b.min || a.max - b.max);
