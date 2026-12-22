/*
 * De zes onderwerpen van /guides/ als model, op één plek berekend: de hub, de
 * onderwerppagina's, de chips en de broodkruimel lezen dit. De indeling staat in
 * config/guide-topics.ts, de kaarten (beeld, levels) in config/guides-hub.ts.
 */

import type { ImageMetadata } from 'astro';
import { hubCategories, hubDungeons, type HubCard } from '../config/guides-hub';
import { topicAlias, topics, type GroupKey, type TopicKey } from '../config/guide-topics';
import { topicTexts } from '../i18n/guide-topics';
import { hubBlurbs, hubT } from '../i18n/guides-hub';
import { localizePath } from '../i18n/utils';
import type { Locale } from '../i18n/ui';
import { dungeonData } from './dungeons';
import { hubImageOf, isExternalCard } from './guides-hub';
import { getPages, pagePath } from './pages';

const cards = new Map(hubCategories.flatMap((category) => category.cards).map((card) => [card.key, card]));
const newDungeons = new Set(hubDungeons.filter((dungeon) => dungeon.isNew).map((dungeon) => dungeon.key));

export const topicPageKey = (key: TopicKey) => `guides/${key}`;
export const topicPageKeys = new Set(topics.map((topic) => topicPageKey(topic.key)));
/** De vijf nieuwe overzichten; /guides/dungeons/ bestond al en blijft in de feeds. */
export const isTopicOverview = (pageKey: string) => pageKey !== 'guides/dungeons' && topicPageKeys.has(pageKey);

/* Elke gids van de hub staat in precies één onderwerp; anders faalt de build. */
{
  const seen = new Map<string, number>();
  for (const key of topics.flatMap((topic) => topic.groups).flatMap((group) => group.cards)) {
    if (!cards.has(key)) throw new Error(`config/guide-topics.ts: geen kaart in de hub voor ${key}`);
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  for (const card of cards.values()) {
    if (isExternalCard(card) || card.key === 'dungeons') continue;
    const n = seen.get(card.key) ?? 0;
    if (n !== 1) throw new Error(`config/guide-topics.ts: ${card.key} staat in ${n} onderwerpen, verwacht 1`);
  }
  // De levels op de kaart en in de dungeondata zijn dezelfde.
  for (const card of cards.values()) {
    const data = card.key.startsWith('dungeons/') ? dungeonData(card.key.slice('dungeons/'.length)) : undefined;
    if (data && data.levels.replace('–', '-') !== card.levels) throw new Error(`Levels van ${card.key}: kaart ${card.levels}, data ${data.levels}`);
  }
}

const mapImages = import.meta.glob<{ default: ImageMetadata }>('../assets/dungeon-maps/*-1.jpg', { eager: true });

/** Het beeld van een kaart; een dungeon zonder schermafdruk toont zijn eigen kaart. */
export function cardImage(card: HubCard): { src: ImageMetadata; isMap: boolean } | undefined {
  // Het beeld van de Library is een rij tooltips: onleesbaar op een kaart.
  const image = card.key === 'dungeons/scarlet-monastery-library' ? undefined : hubImageOf(card.image);
  if (image) return { src: image, isMap: false };
  if (!card.key.startsWith('dungeons/')) return undefined;
  const map = mapImages[`../assets/dungeon-maps/${card.key.slice('dungeons/'.length)}-1.jpg`]?.default;
  return map ? { src: map, isMap: true } : undefined;
}

export type TopicCard = {
  key: string;
  name: string;
  text: string;
  levels?: string;
  href: string;
  isNew: boolean;
  image?: { src: ImageMetadata; isMap: boolean };
};

export async function topicModel(locale: Locale) {
  const pages = await getPages(locale);
  const t = topicTexts[locale];
  const hub = hubT(locale);
  const blurbs = hubBlurbs[locale];

  const cardOf = (key: string): TopicCard => {
    const card = cards.get(key);
    const pageKey = key.startsWith('/') ? key.slice(1) : `guides/${key}`;
    const page = pages.find((other) => other.key === pageKey);
    if (!page) throw new Error(`Gidsenhub: geen pagina ${pageKey}`);
    return {
      key,
      name: t.names[key] ?? (card?.label ? hub(card.label) : page.short),
      text: blurbs[card?.label === 'cardLeveling' ? 'leveling' : key.replace(/^\//, '')] ?? '',
      levels: card?.levels,
      href: key.startsWith('/') ? `${localizePath(key, locale)}/` : pagePath(pageKey, locale),
      isNew: newDungeons.has(key),
      image: card ? cardImage(card) : undefined,
    };
  };

  const model = topics.map((topic) => {
    const n = topic.groups.reduce((sum, group) => sum + group.cards.length, 0);
    const text = t.topics[topic.key];
    return {
      key: topic.key,
      view: topic.view,
      title: text.title,
      text: text.text.replace('{n}', String(n)),
      all: text.all.replace('{n}', String(n)),
      image: hubImageOf(topic.image)!,
      href: pagePath(topicPageKey(topic.key), locale),
      featured: topic.featured.map(cardOf),
      groups: topic.groups.map((group) => ({ key: group.key, title: t.groups[group.key], cards: group.cards.map(cardOf) })),
    };
  });

  return { pages, t, topics: model, cardOf };
}

/** Het onderwerp en de groep waar een pagina bij hoort: `guides/pets/xyz` valt onder pets. */
export function topicOf(pageKey: string): { topic: TopicKey; group: GroupKey; cards: string[] } | undefined {
  const own = pageKey.startsWith('guides/') ? pageKey.slice('guides/'.length) : `/${pageKey}`;
  const parts = own.split('/');
  for (let n = parts.length; n > 0; n--) {
    const candidate = parts.slice(0, n).join('/');
    if (!candidate) break;
    const key = topicAlias[candidate] ?? candidate;
    for (const topic of topics) {
      for (const group of topic.groups) {
        const hit = group.cards.some((card) => card === key || cards.get(card)?.parts?.includes(key));
        if (hit) return { topic: topic.key, group: group.key, cards: group.cards };
      }
    }
  }
  return undefined;
}
