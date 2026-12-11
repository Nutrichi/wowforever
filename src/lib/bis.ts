/*
 * Eén plek die de BiS-lijsten kent (PROJECT_SPEC.md §5).
 *
 * Leest de 757 JSON-bestanden uit src/data/bis/ bij het bouwen, één keer, en
 * geeft ze gesorteerd terug. De pagina's, de navigatie, de sitemap en
 * /llms.txt lezen allemaal hiervandaan, zodat een telling nooit getypt wordt.
 *
 * Een bestand heet <era>-<fase>-<class>-<spec>.json; de inhoud moet daarmee
 * overeenkomen, anders faalt de build luid.
 */

import fs from 'node:fs';
import path from 'node:path';
import type { Locale } from '../i18n/ui';
import { localizePath } from '../i18n/utils';
import { eraKeys, type EraKey } from '../config/eras';
import { bisTabEras, classes, foreverSpecs, isBisEra, listEras, phaseIds, type BisEra } from '../config/bis';

export type BisItem = { name: string; source?: string };
export type BisSlot = { slot: string; items: BisItem[] };
/** `rank` (Forever, from bis-forever-extras.json): 1 is the best enchant for the slot, 2 the alternative or budget option. */
export type BisEnchant = { slot: string; name: string; source?: string; rank?: number };
/** A raid consumable (Forever): `type` is flask, elixir, potion, ... (labels in i18n/bis.ts). */
export type BisConsumable = { type: string; name: string };
export type BisGem = { color: string; name: string };

export type BisList = {
  era: BisEra;
  /**
   * Alleen bij Forever: de lijst voor de Horde, als die ergens verschilt van `slots`
   * (questbeloningen). `slots` is dan de lijst voor de Alliance.
   */
  horde?: BisSlot[];
  phase: string;
  class: string;
  spec: string;
  role: string;
  notes: string;
  updated: string;
  slots: BisSlot[];
  enchants: BisEnchant[];
  gems: BisGem[];
  consumables: BisConsumable[];
  /** `<class>-<spec>`, het laatste deel van het adres. */
  slug: string;
};

const DIR = path.join(process.cwd(), 'src/data/bis');
/*
 * Enchants (best and alternative) and raid consumables per Forever spec (Nutri, 29 November 2026).
 * One source with the addon: tools/addon/enchants/, written here by to_site.py.
 */
const EXTRAS = path.join(process.cwd(), 'src/data/bis-forever-extras.json');

let cache: BisList[] | null = null;

function readAll(): BisList[] {
  const files = fs.readdirSync(DIR).filter((file) => file.endsWith('.json'));
  const extrasFile = fs.existsSync(EXTRAS) ? JSON.parse(fs.readFileSync(EXTRAS, 'utf8')) : { specs: {}, updated: '' };
  const extras: Record<string, { enchants: BisEnchant[]; consumables: BisConsumable[] }> = extrasFile.specs;
  // A Forever list counts as updated when its enchants or consumables change too: the app
  // fetches a list again only when `updated` changes (BisClient.list).
  const extrasUpdated: string = extrasFile.updated ?? '';
  const lists: BisList[] = files.map((file) => {
    const raw = JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8'));
    const expected = `${raw.expansion}-${raw.phase}-${raw.class}-${raw.spec}.json`;
    if (file !== expected) throw new Error(`BiS-bestand ${file} past niet bij zijn inhoud (${expected})`);
    if (!isBisEra(raw.expansion)) throw new Error(`BiS-bestand ${file}: onbekende era ${raw.expansion}`);
    if (!phaseIds[raw.expansion as BisEra].includes(raw.phase)) {
      throw new Error(`BiS-bestand ${file}: onbekende fase ${raw.phase}`);
    }
    if (!classes[raw.class]) throw new Error(`BiS-bestand ${file}: onbekende class ${raw.class}`);
    return {
      era: raw.expansion,
      phase: raw.phase,
      class: raw.class,
      spec: raw.spec,
      role: raw.role ?? '',
      notes: raw.notes ?? '',
      updated: raw.expansion === 'forever' && extrasUpdated > (raw.updated ?? '') ? extrasUpdated : (raw.updated ?? ''),
      slots: raw.slots ?? [],
      horde: raw.horde,
      enchants: (raw.enchants?.length ? raw.enchants : null)
        ?? (raw.expansion === 'forever' ? extras[`${raw.class}-${raw.spec}`]?.enchants : null) ?? [],
      gems: raw.gems ?? [],
      consumables: (raw.expansion === 'forever' ? extras[`${raw.class}-${raw.spec}`]?.consumables : null) ?? [],
      slug: `${raw.class}-${raw.spec}`,
    };
  });

  return lists.sort((a, b) =>
    listEras.indexOf(a.era) - listEras.indexOf(b.era)
    || phaseIds[a.era].indexOf(a.phase) - phaseIds[b.era].indexOf(b.phase)
    || a.class.localeCompare(b.class)
    || a.spec.localeCompare(b.spec));
}

/** Alle lijsten, gesorteerd op era, fase, class en spec. */
export function getBisLists(): BisList[] {
  if (!cache) cache = readAll();
  return cache;
}

export function listsForEra(era: EraKey): BisList[] {
  return getBisLists().filter((list) => list.era === era);
}

/** Het aantal lijsten per era, ook nul voor Forever en Hardcore. */
export function bisEraCounts(): Record<EraKey, number> {
  const counts = Object.fromEntries(eraKeys.map((key) => [key, 0])) as Record<EraKey, number>;
  for (const list of getBisLists()) counts[list.era] += 1;
  return counts;
}

/** De fasen van een era die echt lijsten hebben, in volgorde. */
export function phasesWithLists(era: BisEra): string[] {
  const present = new Set(listsForEra(era).map((list) => list.phase));
  return phaseIds[era].filter((phase) => present.has(phase));
}

/** De datum van de laatst bijgewerkte lijst van een era. */
export function lastUpdated(era: EraKey): Date | undefined {
  const dates = listsForEra(era).map((list) => list.updated).filter(Boolean).sort();
  return dates.length ? new Date(`${dates[dates.length - 1]}T00:00:00Z`) : undefined;
}

/** Het adres van het overzicht, een era of één lijst, in een taal. */
export function bisPath(locale: Locale, era?: EraKey, phase?: string, slug?: string): string {
  // Met slash op het einde: zo stuurt GitHub Pages niet eerst nog door.
  // Een lijst heeft altijd een eigen adres, ook in Forever (/bis/forever/beta/mage-frost/).
  if (era && phase && slug) return `${localizePath(`bis/${era}/${phase}/${slug}`, locale)}/`;
  if (!era || era === 'forever') return `${localizePath('bis', locale)}/`;
  return `${localizePath(`bis/${era}`, locale)}/`;
}

/**
 * Het adres van de eigen pagina van één fase: /bis/classic/p1/.
 *
 * Forever heeft geen era-pagina onder /bis/forever/ (dat is /bis/ zelf), maar
 * de fasen eronder hebben wél een eigen adres. Anders kan een zoekmachine
 * "wow forever bis phase 1" nergens naartoe sturen (PROJECT_SPEC.md §11).
 */
export function bisPhasePath(locale: Locale, era: EraKey, phase: string): string {
  return `${localizePath(`bis/${era}/${phase}`, locale)}/`;
}

/** De adressen van de era-tabs op de BiS-pagina's. */
export function eraHrefs(locale: Locale): Partial<Record<EraKey, string>> {
  return Object.fromEntries(bisTabEras.map((key) => [key, bisPath(locale, key)]));
}

/** Dezelfde class en spec in de andere fasen van een era. */
export function samSpecPhases(list: BisList): BisList[] {
  return listsForEra(list.era).filter((other) => other.slug === list.slug);
}

/** De andere specs van dezelfde class in dezelfde fase. */
export function siblingSpecs(list: BisList): BisList[] {
  return listsForEra(list.era).filter(
    (other) => other.phase === list.phase && other.class === list.class && other.spec !== list.spec,
  );
}

/**
 * Forever specs that have no BiS list yet. Each still gets a page with "Coming soon"
 * (Nutri, 18 November 2026: "the pages should be already there"), without index, until
 * the daily check from Wowhead brings a list and the JSON file replaces it.
 */
export function soonSpecs(): Array<{ class: string; spec: string; slug: string; phase: string }> {
  // Per fase (sinds 11 december 2026 ook Phase 1): elke spec zonder lijst in die fase krijgt een
  // "Coming soon"-pagina op zijn eigen adres, /bis/forever/p1/<class>-<spec>/.
  return phaseIds.forever.flatMap((phase) => {
    const have = new Set(listsForEra('forever').filter((list) => list.phase === phase).map((list) => list.slug));
    return foreverSpecs
      .map(([cls, spec]) => ({ class: cls, spec, slug: `${cls}-${spec}`, phase }))
      .filter((entry) => !have.has(entry.slug));
  });
}
