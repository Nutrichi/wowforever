/*
 * Teksten van de zes onderwerpen onder /guides/ (config/guide-topics.ts), in zes talen,
 * met de hand geschreven. Namen uit het spel blijven Engels (SCHRIJFSTIJL.md §6).
 */
import type { Locale } from './ui';
import type { GroupKey, TopicKey } from '../config/guide-topics';

type TopicText = { title: string; text: string; all: string };

type Texts = {
  topics: Record<TopicKey, TopicText>;
  groups: Record<GroupKey, string>;
  /** Vollere naam dan `short` op de kaart en in de tabel. */
  names: Record<string, string>;
  menu: string;
  find: string;
  findExample: string;
  results: string;
  none: string;
  level: string;
  levels: string;
  colGuide: string;
  colLevel: string;
  colAbout: string;
  mostRead: string;
  updated: string;
  onNow: string;
  until: string;
  elsewhere: string;
  classGuides: string;
  newInForever: string;
  everyQuest: string;
  everyQuestIntro: string;
  questCount: string;
  colStart: string;
};

export const topicTexts: Record<Locale, Texts> = {
  en: {
    topics: {
      leveling: { title: 'Leveling', text: 'Zones, routes and the best addon for you', all: 'All leveling guides' },
      dungeons: { title: 'Dungeons', text: 'All {n} dungeons with map, loot and quests', all: 'All {n} dungeons' },
      raids: { title: 'Raids and level 60', text: 'Three raids, Taldramir and Tier 0.5', all: 'Everything for level 60' },
      collections: { title: 'Pets, mounts and books', text: 'Where every one of them comes from', all: 'All collections' },
      world: { title: 'Travel and world', text: 'Get around, and what is going on in Azeroth', all: 'Hardcore, PvP and events' },
      gold: { title: 'Gold and features', text: 'Make gold and use what is new', all: 'UI tools, suffixes and more' },
    },
    groups: {
      routes: 'Zones and routes', addons: 'Choosing an addon',
      band13: 'Level 13 to 24', band28: 'Level 28 to 35', band40: 'Level 40 to 52', band55: 'Level 55 and up',
      raids: 'Raids', ready: 'Getting ready', collect: 'Collections', handy: 'Handy items',
      travel: 'Getting around', events: 'Events', ways: 'Ways to play', gold: 'Gold', features: 'Features',
    },
    names: { bmah: 'Black Market Auction House', pets: 'Companion pets', 'capital-city-travel': 'Travel between capitals', 'flight-paths': 'Flight paths', '/forever': 'About WoW Forever' },
    menu: 'Guide topics',
    find: 'Find a guide', findExample: 'For example Dalaran', results: 'Results',
    none: 'No guide with that word. Try a shorter one.',
    level: 'Level {n}', levels: 'Level', colGuide: 'Guide', colLevel: 'Level', colAbout: 'What is in it',
    mostRead: 'Most read', updated: 'Just updated', onNow: 'On now', until: '{name}, until {date}', elsewhere: 'Elsewhere', classGuides: 'Class guides',
    newInForever: 'New',
    everyQuest: 'Every dungeon quest', everyQuestIntro: 'Open a dungeon to see where each quest starts and from which level you can pick it up. A click on a quest shows all its steps and rewards.',
    questCount: '{n} quests', colStart: 'Where it starts',
  },
  nl: {
    topics: {
      leveling: { title: 'Levelen', text: 'Gebieden, routes en de beste addon voor jou', all: 'Alle levelgidsen' },
      dungeons: { title: 'Dungeons', text: 'Alle {n} dungeons met kaart, loot en quests', all: 'Alle {n} dungeons' },
      raids: { title: 'Raids en level 60', text: 'Drie raids, Taldramir en Tier 0.5', all: 'Alles voor level 60' },
      collections: { title: 'Pets, mounts en boeken', text: 'Waar je ze allemaal vindt', all: 'Alle collecties' },
      world: { title: 'Reizen en de wereld', text: 'Van hier naar daar, en wat er loopt in Azeroth', all: 'Hardcore, PvP en events' },
      gold: { title: 'Goud en functies', text: 'Verdien goud en gebruik wat er nieuw is', all: 'UI-tools, suffixes en meer' },
    },
    groups: {
      routes: 'Gebieden en routes', addons: 'Een addon kiezen',
      band13: 'Level 13 tot 24', band28: 'Level 28 tot 35', band40: 'Level 40 tot 52', band55: 'Vanaf level 55',
      raids: 'Raids', ready: 'Voorbereiding', collect: 'Collecties', handy: 'Handige items',
      travel: 'Reizen', events: 'Events', ways: 'Manieren om te spelen', gold: 'Goud', features: 'Functies',
    },
    names: { bmah: 'Black Market Auction House', pets: 'Companion pets', 'capital-city-travel': 'Reizen tussen hoofdsteden', 'flight-paths': 'Flight paths', '/forever': 'Over WoW Forever' },
    menu: 'Onderwerpen',
    find: 'Zoek een gids', findExample: 'Bijvoorbeeld Dalaran', results: 'Resultaten',
    none: 'Geen gids met dat woord. Probeer een korter woord.',
    level: 'Level {n}', levels: 'Level', colGuide: 'Gids', colLevel: 'Level', colAbout: 'Wat erin staat',
    mostRead: 'Meest gelezen', updated: 'Net bijgewerkt', onNow: 'Nu bezig', until: '{name}, tot {date}', elsewhere: 'Elders', classGuides: 'Classgidsen',
    newInForever: 'Nieuw',
    everyQuest: 'Elke dungeonquest', everyQuestIntro: 'Open een dungeon om te zien waar elke quest begint en vanaf welk level je hem kunt aannemen. Klik op een quest voor alle stappen en beloningen.',
    questCount: '{n} quests', colStart: 'Waar hij begint',
  },
  fr: {
    topics: {
      leveling: { title: 'Leveling', text: 'Les zones, les routes et l’addon qui vous convient', all: 'Tous les guides de leveling' },
      dungeons: { title: 'Donjons', text: 'Les {n} donjons avec carte, butin et quêtes', all: 'Les {n} donjons' },
      raids: { title: 'Raids et niveau 60', text: 'Trois raids, Taldramir et le Tier 0.5', all: 'Tout pour le niveau 60' },
      collections: { title: 'Mascottes, montures et livres', text: 'Où trouver chacun d’eux', all: 'Toutes les collections' },
      world: { title: 'Voyages et monde', text: 'Se déplacer, et ce qui se passe en Azeroth', all: 'Hardcore, PvP et événements' },
      gold: { title: 'Or et nouveautés', text: 'Gagner de l’or et utiliser les nouveautés', all: 'Interface, suffixes et plus' },
    },
    groups: {
      routes: 'Zones et routes', addons: 'Choisir un addon',
      band13: 'Niveaux 13 à 24', band28: 'Niveaux 28 à 35', band40: 'Niveaux 40 à 52', band55: 'À partir du niveau 55',
      raids: 'Raids', ready: 'Se préparer', collect: 'Collections', handy: 'Objets pratiques',
      travel: 'Se déplacer', events: 'Événements', ways: 'Façons de jouer', gold: 'Or', features: 'Nouveautés',
    },
    names: { bmah: 'Black Market Auction House', pets: 'Mascottes', 'flight-paths': 'Flight paths', '/forever': 'À propos de WoW Forever' },
    menu: 'Thèmes des guides',
    find: 'Trouver un guide', findExample: 'Par exemple Dalaran', results: 'Résultats',
    none: 'Aucun guide avec ce mot. Essayez un mot plus court.',
    level: 'Niveau {n}', levels: 'Niveau', colGuide: 'Guide', colLevel: 'Niveau', colAbout: 'Contenu',
    mostRead: 'Les plus lus', updated: 'Mis à jour', onNow: 'En ce moment', until: '{name}, jusqu’au {date}', elsewhere: 'Ailleurs', classGuides: 'Guides de classe',
    newInForever: 'Nouveau',
    everyQuest: 'Chaque quête de donjon', everyQuestIntro: 'Ouvrez un donjon pour voir où commence chaque quête et dès quel niveau vous pouvez la prendre. Cliquez sur une quête pour toutes ses étapes et récompenses.',
    questCount: '{n} quêtes', colStart: 'Où elle commence',
  },
  es: {
    topics: {
      leveling: { title: 'Subir de nivel', text: 'Zonas, rutas y el mejor addon para ti', all: 'Todas las guías para subir' },
      dungeons: { title: 'Mazmorras', text: 'Las {n} mazmorras con mapa, botín y misiones', all: 'Las {n} mazmorras' },
      raids: { title: 'Bandas y nivel 60', text: 'Tres bandas, Taldramir y Tier 0.5', all: 'Todo para el nivel 60' },
      collections: { title: 'Mascotas, monturas y libros', text: 'De dónde sale cada uno', all: 'Todas las colecciones' },
      world: { title: 'Viajes y mundo', text: 'Cómo moverte y qué pasa en Azeroth', all: 'Hardcore, PvP y eventos' },
      gold: { title: 'Oro y novedades', text: 'Gana oro y aprovecha lo nuevo', all: 'Interfaz, sufijos y más' },
    },
    groups: {
      routes: 'Zonas y rutas', addons: 'Elegir un addon',
      band13: 'Nivel 13 a 24', band28: 'Nivel 28 a 35', band40: 'Nivel 40 a 52', band55: 'Desde el nivel 55',
      raids: 'Bandas', ready: 'Prepararse', collect: 'Colecciones', handy: 'Objetos útiles',
      travel: 'Moverse', events: 'Eventos', ways: 'Formas de jugar', gold: 'Oro', features: 'Novedades',
    },
    names: { bmah: 'Black Market Auction House', pets: 'Mascotas', 'flight-paths': 'Flight paths', '/forever': 'Sobre WoW Forever' },
    menu: 'Temas de las guías',
    find: 'Buscar una guía', findExample: 'Por ejemplo Dalaran', results: 'Resultados',
    none: 'Ninguna guía con esa palabra. Prueba una más corta.',
    level: 'Nivel {n}', levels: 'Nivel', colGuide: 'Guía', colLevel: 'Nivel', colAbout: 'Qué contiene',
    mostRead: 'Más leídas', updated: 'Actualizadas', onNow: 'Ahora', until: '{name}, hasta el {date}', elsewhere: 'Más secciones', classGuides: 'Guías de clase',
    newInForever: 'Nueva',
    everyQuest: 'Cada misión de mazmorra', everyQuestIntro: 'Abre una mazmorra para ver dónde empieza cada misión y desde qué nivel puedes aceptarla. Haz clic en una misión para ver todos sus pasos y recompensas.',
    questCount: '{n} misiones', colStart: 'Dónde empieza',
  },
  it: {
    topics: {
      leveling: { title: 'Livellamento', text: 'Zone, percorsi e l’addon giusto per te', all: 'Tutte le guide per livellare' },
      dungeons: { title: 'Dungeon', text: 'Tutti i {n} dungeon con mappa, bottino e missioni', all: 'Tutti i {n} dungeon' },
      raids: { title: 'Incursioni e livello 60', text: 'Tre incursioni, Taldramir e il Tier 0.5', all: 'Tutto per il livello 60' },
      collections: { title: 'Mascotte, cavalcature e libri', text: 'Da dove viene ognuno', all: 'Tutte le collezioni' },
      world: { title: 'Viaggi e mondo', text: 'Come spostarti e cosa succede ad Azeroth', all: 'Hardcore, PvP ed eventi' },
      gold: { title: 'Oro e novità', text: 'Guadagna oro e usa le novità', all: 'Interfaccia, suffissi e altro' },
    },
    groups: {
      routes: 'Zone e percorsi', addons: 'Scegliere un addon',
      band13: 'Livello da 13 a 24', band28: 'Livello da 28 a 35', band40: 'Livello da 40 a 52', band55: 'Dal livello 55',
      raids: 'Incursioni', ready: 'Prepararsi', collect: 'Collezioni', handy: 'Oggetti utili',
      travel: 'Spostarsi', events: 'Eventi', ways: 'Modi di giocare', gold: 'Oro', features: 'Novità',
    },
    names: { bmah: 'Black Market Auction House', pets: 'Mascotte', 'flight-paths': 'Flight paths', '/forever': 'Su WoW Forever' },
    menu: 'Argomenti delle guide',
    find: 'Trova una guida', findExample: 'Per esempio Dalaran', results: 'Risultati',
    none: 'Nessuna guida con questa parola. Provane una più corta.',
    level: 'Livello {n}', levels: 'Livello', colGuide: 'Guida', colLevel: 'Livello', colAbout: 'Cosa contiene',
    mostRead: 'Le più lette', updated: 'Aggiornate', onNow: 'In corso', until: '{name}, fino al {date}', elsewhere: 'Altre sezioni', classGuides: 'Guide di classe',
    newInForever: 'Nuovo',
    everyQuest: 'Ogni missione dei dungeon', everyQuestIntro: 'Apri un dungeon per vedere dove inizia ogni missione e da quale livello puoi accettarla. Clicca su una missione per tutti i passi e le ricompense.',
    questCount: '{n} missioni', colStart: 'Dove inizia',
  },
  de: {
    topics: {
      leveling: { title: 'Leveln', text: 'Zonen, Routen und das passende Addon für dich', all: 'Alle Levelguides' },
      dungeons: { title: 'Dungeons', text: 'Alle {n} Dungeons mit Karte, Beute und Quests', all: 'Alle {n} Dungeons' },
      raids: { title: 'Raids und Level 60', text: 'Drei Raids, Taldramir und Tier 0.5', all: 'Alles für Level 60' },
      collections: { title: 'Haustiere, Reittiere und Bücher', text: 'Woher jedes einzelne kommt', all: 'Alle Sammlungen' },
      world: { title: 'Reisen und Welt', text: 'Von A nach B, und was in Azeroth läuft', all: 'Hardcore, PvP und Events' },
      gold: { title: 'Gold und Funktionen', text: 'Verdiene Gold und nutze, was neu ist', all: 'UI-Werkzeuge, Suffixe und mehr' },
    },
    groups: {
      routes: 'Zonen und Routen', addons: 'Ein Addon wählen',
      band13: 'Level 13 bis 24', band28: 'Level 28 bis 35', band40: 'Level 40 bis 52', band55: 'Ab Level 55',
      raids: 'Raids', ready: 'Vorbereitung', collect: 'Sammlungen', handy: 'Nützliche Items',
      travel: 'Reisen', events: 'Events', ways: 'Spielweisen', gold: 'Gold', features: 'Funktionen',
    },
    names: { bmah: 'Black Market Auction House', pets: 'Haustiere', 'capital-city-travel': 'Reisen zwischen Hauptstädten', 'flight-paths': 'Flight paths', '/forever': 'Über WoW Forever' },
    menu: 'Themen der Guides',
    find: 'Guide suchen', findExample: 'Zum Beispiel Dalaran', results: 'Ergebnisse',
    none: 'Kein Guide mit diesem Wort. Versuche ein kürzeres.',
    level: 'Level {n}', levels: 'Level', colGuide: 'Guide', colLevel: 'Level', colAbout: 'Was drinsteht',
    mostRead: 'Meistgelesen', updated: 'Gerade aktualisiert', onNow: 'Läuft gerade', until: '{name}, bis {date}', elsewhere: 'Mehr auf der Seite', classGuides: 'Klassenguides',
    newInForever: 'Neu',
    everyQuest: 'Jede Dungeonquest', everyQuestIntro: 'Öffne einen Dungeon, um zu sehen, wo jede Quest beginnt und ab welchem Level du sie annehmen kannst. Ein Klick auf eine Quest zeigt alle Schritte und Belohnungen.',
    questCount: '{n} Quests', colStart: 'Wo sie beginnt',
  },
};

/** Vult {n}, {name} en {date} in. */
export const fill = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? ''));
