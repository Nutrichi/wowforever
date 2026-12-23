/*
 * /llms.txt (PROJECT_SPEC.md §11): waar de site over gaat en hoe hij in elkaar
 * zit, voor taalmodellen die hem lezen. Bij elke build opnieuw gemaakt uit
 * dezelfde bronnen als de pagina's, dus hij noemt nooit een sectie die er niet
 * is (§4.2).
 *
 * In het Engels, want dat is de brontaal van de site.
 */

import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';
import { defaultLocale, localeNames, locales, ui } from '../i18n/ui';
import { localizePath } from '../i18n/utils';
import { bisEraCounts, bisPath, bisPhasePath, listsForEra, phasesWithLists } from '../lib/bis';
import { getPages } from '../lib/pages';
import { getReputations, reputationPath } from '../lib/reputations';
import { topicModel } from '../lib/guide-topics';
import { hasRecipes, hasRoute, tsData, tsPath } from '../lib/tradeskills-forever';
import { bisEras, phaseContent } from '../config/bis';
import { eras } from '../config/eras';
import { tradeskills } from '../config/guides';

/*
 * Sinds 22 december 2026 een korte wegwijzer in plaats van een lijst van elke pagina
 * (die was 295 KB met 1.110 links; daar is de sitemap voor). Elke sectie, elke fase met
 * raids en dungeons, de gidsen per onderwerp en de nieuwste posts.
 */
const newsCount = 20;

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://wowforever.be');
  const url = (path: string) => new URL(path, base).href;
  const en = ui.en;

  const posts = await getPosts(defaultLocale);
  const pages = await getPages(defaultLocale);
  const byKey = new Map(pages.map((page) => [page.key, page]));
  const pageLine = (page: (typeof pages)[number]) => `- [${page.title}](${url(page.href)}): ${page.description}`;
  const hidden = (page: (typeof pages)[number]) => !!(page.entry.data as { noindex?: boolean }).noindex;

  const bisCounts = bisEraCounts();
  const bisReady = bisEras.filter((era) => bisCounts[era] > 0);
  const factions = await getReputations(defaultLocale);
  const { topics } = await topicModel(defaultLocale);

  const list = (names: string[]) => new Intl.ListFormat('en-GB').format(names);

  // Forever: pre-raid en elke raidfase apart, met wat erin zit.
  const foreverBis = phasesWithLists('forever').map((phase) => {
    const n = listsForEra('forever').filter((entry) => entry.phase === phase).length;
    const raids = phaseContent.forever?.[phase]?.raids ?? [];
    return phase === 'preraid'
      ? `- [WoW Forever pre-raid BiS](${url(bisPhasePath(defaultLocale, 'forever', phase))}): ${n} lists for level 60 before the first raid, one per class and spec, with three options per slot and the source of every item.`
      : `- [WoW Forever ${phase.replace('p', 'Phase ')} BiS](${url(bisPhasePath(defaultLocale, 'forever', phase))}): ${n} lists for level 60 with raid gear${raids.length ? ` from ${list(raids)}` : ''}, one per class and spec, with three options per slot and the source of every item.`;
  });

  const classicBis = bisReady.flatMap((era) => phasesWithLists(era).map((phase) => {
    const content = phaseContent[era]?.[phase];
    const where = phase === 'preraid'
      ? `pre-raid best in slot, from ${list(content?.dungeons ?? ['the dungeons'])}`
      : content?.raids.length ? `best in slot for ${list(content.raids)}` : 'best in slot for this phase';
    return `- [${eras[era].name} ${phase === 'preraid' ? 'pre-raid' : phase.replace('p', 'Phase ')} BiS](${url(bisPhasePath(defaultLocale, era, phase))}): ${where}.`;
  }));

  const classHubs = pages.filter((page) => /^classes\/[^/]+$/.test(page.key) && !hidden(page));
  const skills = tradeskills.filter((skill) => tsData(skill.key));

  const lines = [
    '# WoW Forever',
    '',
    `> ${en['site.description']}`,
    '',
    `${en['site.disclaimer']} Written by Nutri, who plays the game.`,
    '',
    `Every page exists in ${locales.length} languages: ${locales
      .map((locale) => `${localeNames[locale]} (${url(localizePath('', locale))})`)
      .join(', ')}. Names from the game are never translated. This file is a short guide to the site; every page is in the [sitemap](${url('/sitemap.xml')}).`,
    '',
    '## Best in slot',
    '',
    `- [All BiS lists](${url(bisPath(defaultLocale))}): every list has its own page at /bis/<era>/<phase>/<class>-<spec>/.`,
    ...foreverBis,
    '',
    '## Guides',
    '',
    ...(byKey.has('forever') ? [pageLine(byKey.get('forever')!)] : []),
    ...topics.map((topic) => `- [${topic.title}](${url(topic.href)}): ${topic.groups.flatMap((group) => group.cards).map((card) => card.name).join(', ')}.`),
    '',
    '## Classes',
    '',
    ...classHubs.map(pageLine),
    '',
    '## Professions',
    '',
    ...skills.map((skill) => {
      const parts = [
        ...(hasRoute(skill.key) ? [`[leveling 1-300](${url(tsPath(defaultLocale, skill.key, 'leveling'))})`] : []),
        ...(hasRecipes(skill.key) ? [`[all recipes](${url(tsPath(defaultLocale, skill.key, 'recipes'))})`] : []),
      ];
      return `- [${skill.name}](${url(tsPath(defaultLocale, skill.key))})${parts.length ? `: ${parts.join(', ')}` : ''}`;
    }),
    '',
    '## Reputations',
    '',
    ...(factions.length ? [`- [All reputations](${url(reputationPath(defaultLocale))}): how to raise each faction and what it gives.`] : []),
    ...factions.map((faction) => `- [${faction.data.faction}](${url(faction.href)}): ${faction.data.method}`),
    '',
    '## Tools',
    '',
    `- [Talent calculator](${url(localizePath('talents', defaultLocale))}/): all nine classes of WoW Forever, plus the Legacy perks.`,
    `- [Class picker](${url(localizePath('class-picker', defaultLocale))}/): short questions that pick a class and a spec for new players.`,
    `- [Raid planner](${url(localizePath('raid', defaultLocale))}/): groups, buffs and debuffs for 5, 10, 20 and 40 players.`,
    `- [Taldramir tracker](${url(localizePath('taldramir', defaultLocale))}/): every step to the legendary staff and the live auction house cost of its materials.`,
    '',
    '## Latest news',
    '',
    `- [All news](${url('/')}): the full archive, newest first.`,
    ...posts.slice(0, newsCount).map((post) => `- [${post.title}](${url(post.href)}): ${post.description}`),
    '',
    '## Optional',
    '',
    'Lists for the older versions of WoW Classic.',
    '',
    ...classicBis,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
