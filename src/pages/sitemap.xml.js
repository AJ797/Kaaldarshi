import { buildSitemap } from '../lib/crawl';
import { getPillars, getServices, pillarPath, servicePath } from '../lib/solutions';
import { absoluteUrl, canonicalPath } from '../lib/urls';

/* Static pages are read from the files in this folder, so adding one is
   enough to list it. Dynamic routes ([param]) are added from their data. */
const UNLISTED = ['/404', '/thanks'];
const staticPaths = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((file) => !file.includes('['))
  .map((file) => canonicalPath(file.replace(/^\./, '').replace(/\.astro$/, '.html')))
  .filter((path) => !UNLISTED.includes(path));

const dated = (path, { data }) => ({
  path,
  lastmod: (data.updated ?? data.published)?.toISOString().slice(0, 10),
});

export async function GET({ site }) {
  const [pillars, services] = await Promise.all([getPillars(), getServices()]);

  const entries = [
    ...staticPaths.map((path) => ({ path })),
    ...pillars.map((pillar) => dated(pillarPath(pillar), pillar)),
    ...services.map((service) => dated(servicePath(service), service)),
  ].map(({ path, lastmod }) => ({ loc: absoluteUrl(path, site), lastmod }));

  return new Response(buildSitemap(entries), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
