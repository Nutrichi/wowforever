// @ts-check
import { defineConfig } from 'astro/config';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import whAutolink from './src/plugins/rehype-wh-autolink.mjs';
import wfCards from './src/plugins/rehype-cards.mjs';
import talentBuild from './src/plugins/rehype-talent-build.mjs';

/*
 * Placeholder pages ("Coming soon", Nutri 18 November 2026) carry noindex and stay out of
 * the sitemap: Forever BiS specs without a JSON list, and pages with `noindex: true`.
 * Paths without the language prefix.
 */
const soonPaths = (() => {
  const out = new Set();
  const specs = JSON.parse(readFileSync('./src/config/forever-specs.json', 'utf8'));
  for (const [cls, spec] of specs) {
    if (!existsSync(`./src/data/bis/forever-preraid-${cls}-${spec}.json`)) out.add(`/bis/forever/preraid/${cls}-${spec}/`);
  }
  const walk = (dir, rel) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) walk(`${dir}/${entry.name}`, `${rel}${entry.name}/`);
      else if (entry.name.endsWith('.md') && /^noindex: true$/m.test(readFileSync(`${dir}/${entry.name}`, 'utf8'))) {
        out.add(`/${rel}${entry.name.replace(/\.md$/, '')}/`);
      }
    }
  };
  walk('./src/content/pages/en', '');
  return out;
})();
const isSoon = (pathname) => soonPaths.has(pathname.replace(/^\/(nl|fr|es|it|de)\//, '/'));

/*
 * lastmod in de sitemap (8 oktober 2026). De sitemap wordt geschreven nadat
 * alle pagina's in dist staan; per adres lezen we daar de dateModified uit de
 * JSON-LD van die pagina. Posts, gidsen, pagina's en BiS-lijsten dragen die al,
 * dus de sitemap zegt nooit iets anders dan de pagina zelf. Een pagina zonder
 * dateModified (een overzicht, een calculator) krijgt geen lastmod.
 */
const distDir = new URL('./dist/', import.meta.url);
function lastmodFor(url) {
  const path = new URL(url).pathname;
  const file = new URL(`.${path}${path.endsWith('/') ? 'index.html' : ''}`, distDir);
  try {
    return readFileSync(file, 'utf8').match(/"dateModified":"([^"]+)"/)?.[1];
  } catch {
    return undefined;
  }
}

// https://astro.build/config
const withSlash = (map) => Object.fromEntries(Object.entries(map).map(([from, to]) => [from, /[/#?]$|[#?]/.test(to) || to.endsWith('/') ? to : `${to}/`]));

const classGuideRedirects = Object.fromEntries(
  Object.entries(JSON.parse(readFileSync(new URL('./src/config/class-guides.json', import.meta.url), 'utf8')))
    .flatMap(([old, key]) => ['', '/nl', '/fr', '/es', '/it', '/de'].map((l) => [`${l}/guides/${old}`, `${l}/${key}/`])),
);

/*
 * Real 301 redirects on Cloudflare (1 January 2027). Astro writes a small page with a meta refresh for
 * every old address, and search engines report those pages as having no h1 and no description. This
 * writes the same list, from `redirects` below, to dist/_redirects, which Cloudflare Workers applies
 * before it looks for a file. Both spellings, with and without the last slash. GitHub Pages (the
 * reserve) ignores the file and keeps using the small pages.
 */
const cloudflareRedirects = () => {
  let map = {};
  return {
    name: 'cloudflare-redirects',
    hooks: {
      'astro:config:done': ({ config }) => { map = config.redirects; },
      'astro:build:done': ({ dir, logger }) => {
        const rules = Object.entries(map).flatMap(([from, to]) => {
          const target = typeof to === 'string' ? to : to.destination;
          return [`${from} ${target} 301`, `${from}/ ${target} 301`];
        });
        if (rules.length > 2000) throw new Error(`_redirects: ${rules.length} rules, Cloudflare allows 2000`);
        writeFileSync(new URL('_redirects', dir), `${rules.join('\n')}\n`);
        logger.info(`${rules.length} rules in _redirects`);
      },
    },
  };
};

export default defineConfig({
  site: 'https://wowforever.be',

  // Statische uitvoer, geen server. PROJECT_SPEC.md §3.
  output: 'static',
  trailingSlash: 'ignore',

  /*
   * Een pagina alvast ophalen zodra de muis op een link rust, zodat een klik
   * in het menu meteen verder gaat.
   */
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },

  /*
   * Wowhead-links bij het bouwen (29 september 2026): een bekende naam in een
   * Markdown-pagina wordt een link met icoon, kleur en tooltip. Zie het plugin.
   */
  markdown: {
    processor: satteri({ hastPlugins: [whAutolink, talentBuild, wfCards] }),
  },

  /*
   * Verhuisde gidsen (28 september 2026): de dungeongidsen staan sinds dan
   * onder /guides/dungeons/. Astro schrijft voor elk oud adres een kleine
   * pagina die meteen doorstuurt, zodat links en zoekresultaten blijven werken.
   */
  // Every target ends in a slash, like the pages themselves: no extra hop and a canonical that matches (18 November 2026).
  redirects: withSlash({
    // Class guides under their class (Nutri, 18 November 2026: "Move under the class"); the map is config/class-guides.json.
    ...classGuideRedirects,
    /*
     * De vergelijking met Joana is weg (19 oktober 2026, Nutri: "Remove Joana right now from
     * the whole website because Joana does not have a guide for WoW Forever"). Sinds 21 oktober
     * 2026 is er Journey tegen Joana's Guides (Nutri, na uitleg van TomCat), dus het oude adres
     * gaat daarheen.
     */
    '/compare/restedxp-vs-joana': '/compare/journey-vs-joana',
    '/nl/compare/restedxp-vs-joana': '/nl/compare/journey-vs-joana',
    '/fr/compare/restedxp-vs-joana': '/fr/compare/journey-vs-joana',
    '/es/compare/restedxp-vs-joana': '/es/compare/journey-vs-joana',
    '/it/compare/restedxp-vs-joana': '/it/compare/journey-vs-joana',
    '/de/compare/restedxp-vs-joana': '/de/compare/journey-vs-joana',
    // Scarlet Monastery in vier vleugels (19 oktober 2026): de oude pagina stuurt door naar de Graveyard.
    '/guides/dungeons/scarlet-monastery': '/guides/dungeons/scarlet-monastery-graveyard',
    '/nl/guides/dungeons/scarlet-monastery': '/nl/guides/dungeons/scarlet-monastery-graveyard',
    '/fr/guides/dungeons/scarlet-monastery': '/fr/guides/dungeons/scarlet-monastery-graveyard',
    '/es/guides/dungeons/scarlet-monastery': '/es/guides/dungeons/scarlet-monastery-graveyard',
    '/it/guides/dungeons/scarlet-monastery': '/it/guides/dungeons/scarlet-monastery-graveyard',
    '/de/guides/dungeons/scarlet-monastery': '/de/guides/dungeons/scarlet-monastery-graveyard',
    '/guides/ruins-of-lordaeron': '/guides/dungeons/ruins-of-lordaeron',
    '/guides/hall-of-thanes-quests': '/guides/dungeons/hall-of-thanes',
    '/nl/guides/ruins-of-lordaeron': '/nl/guides/dungeons/ruins-of-lordaeron',
    '/nl/guides/hall-of-thanes-quests': '/nl/guides/dungeons/hall-of-thanes',
    '/fr/guides/ruins-of-lordaeron': '/fr/guides/dungeons/ruins-of-lordaeron',
    '/fr/guides/hall-of-thanes-quests': '/fr/guides/dungeons/hall-of-thanes',
    '/es/guides/ruins-of-lordaeron': '/es/guides/dungeons/ruins-of-lordaeron',
    '/es/guides/hall-of-thanes-quests': '/es/guides/dungeons/hall-of-thanes',
    '/it/guides/ruins-of-lordaeron': '/it/guides/dungeons/ruins-of-lordaeron',
    '/it/guides/hall-of-thanes-quests': '/it/guides/dungeons/hall-of-thanes',
    '/de/guides/ruins-of-lordaeron': '/de/guides/dungeons/ruins-of-lordaeron',
    '/de/guides/hall-of-thanes-quests': '/de/guides/dungeons/hall-of-thanes',

    /*
     * De drie fasen van de Forever-roadmap hadden tot 19 oktober 2026 een eigen
     * pagina onder BIS, zonder lijsten. Wat er per fase opengaat staat nu op
     * /forever/, de algemene pagina over WoW Forever (Nutri). Phase 1 heeft sinds
     * 11 december 2026 weer een echte BiS-pagina, dus die redirect is weg.
     */
    '/bis/forever/p2': '/forever/',
    '/bis/forever/p3': '/forever/',
    '/nl/bis/forever/p2': '/nl/forever/',
    '/nl/bis/forever/p3': '/nl/forever/',
    '/fr/bis/forever/p2': '/fr/forever/',
    '/fr/bis/forever/p3': '/fr/forever/',
    '/es/bis/forever/p2': '/es/forever/',
    '/es/bis/forever/p3': '/es/forever/',
    '/it/bis/forever/p2': '/it/forever/',
    '/it/bis/forever/p3': '/it/forever/',
    '/de/bis/forever/p2': '/de/forever/',
    '/de/bis/forever/p3': '/de/forever/',

    /*
     * De korte link wowforever.be/rxp (en zo ook /journey, public/journey.html) staat hier niet meer, maar in
     * public/rxp.html (Nutri, 6 oktober 2026: "I want to go INSTANT to my
     * referral link. No delay."). Een redirect van Astro wordt rxp/index.html:
     * GitHub stuurt /rxp dan eerst door naar /rxp/, en de pagina toont
     * "Redirecting from ..." tot de meta-refresh afgaat. rxp.html serveert
     * GitHub rechtstreeks op /rxp, en het script in de head springt door
     * voordat er iets getekend wordt.
     */
  }),

  // Zes talen (PROJECT_SPEC.md §8). Engels staat op /, de rest op /nl/ /fr/ /es/ /it/ /de/.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'nl', 'fr', 'es', 'it', 'de'],
    routing: {
      prefixDefaultLocale: false,
      // Geen doorverwijzing door de server. De browsertaal kiest alleen bij het
      // allereerste bezoek, in de browser zelf (BaseLayout, §8).
      redirectToDefaultLocale: false,
    },
  },

  // De balk rechtsonder tijdens `npm run dev` staat in de weg en zit nooit in de build.
  devToolbar: {
    enabled: false,
  },

  /*
   * Stijlen per component met een korte klasse (astro-xxxx) in plaats van het
   * lange attribuut data-astro-cid-xxxx (11 december 2026). Zelfde specificiteit,
   * dus dezelfde weergave, maar ongeveer 40 MB minder HTML over de hele site.
   */
  scopedStyleStrategy: 'class',

  build: {
    // Nette mappen zodat /nl/ met een slash werkt op GitHub Pages.
    format: 'directory',
    /*
     * De CSS als eigen bestand, dat de browser na de eerste pagina bewaart.
     * Tot 7 oktober 2026 stond hier 'always' (§11: een rondreis minder), maar
     * dan droeg elke pagina dezelfde 37 KB CSS: 292 MB van een build van 866 MB,
     * dicht bij de grens van 1 GB van GitHub Pages. Nutri koos op 7 oktober om
     * dat nu aan te pakken. Kleine stylesheets zet Astro nog wel in de pagina.
     */
    inlineStylesheets: 'auto',
  },

  /*
   * De sitemap, bij elke build opnieuw, met de taalversies van elke pagina.
   * Lege secties hebben geen pagina en staan er dus niet in (§4.2). De
   * inzendpagina draagt noindex en hoort er ook niet in.
   */
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', nl: 'nl', fr: 'fr', es: 'es', it: 'it', de: 'de' },
      },
      filter: (page) => !/\/(submit|privacy|support)\/?$/.test(new URL(page).pathname) && !isSoon(new URL(page).pathname),
      serialize(item) {
        const lastmod = lastmodFor(item.url);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
    cloudflareRedirects(),
  ],

  vite: {
    /*
     * Een eigen cache voor controles en builds naast een draaiende dev-server:
     * `WF_VITE_CACHE=node_modules/.vite-check npx astro check`. Zonder dat
     * bouwt een controle de voorgebouwde bibliotheken van de dev-server om.
     */
    cacheDir: process.env.WF_VITE_CACHE || 'node_modules/.vite',
    build: {
      /*
       * Scripts nooit in de pagina zelf (11 december 2026). Astro zette elk
       * script onder 4 KB in elke pagina: zo'n 15 KB per pagina, 180 MB over de
       * hele site en de reden dat de build boven de 1 GB van GitHub Pages ging.
       * Als eigen bestand haalt de browser ze een keer op en bewaart ze.
       * Andere bestanden (CSS, beelden) houden de gewone grens van 4 KB.
       */
      assetsInlineLimit: (file) => (/\.(js|mjs)$/.test(file) ? false : undefined),
    },
  },
});
