import { writeFile } from 'node:fs/promises';
import { buildRedirects } from '../src/lib/crawl.ts';

/** Writes dist/_redirects from the pages Astro actually built, so a new page
    can never be missing its rule. `extra` takes raw Netlify redirect lines. */
export default function netlifyRedirects({ extra = [] } = {}) {
  return {
    name: 'netlify-redirects',
    hooks: {
      'astro:build:done': async ({ pages, dir }) => {
        const rules = buildRedirects(pages.map((page) => page.pathname), extra);
        await writeFile(new URL('_redirects', dir), rules);
      },
    },
  };
}
