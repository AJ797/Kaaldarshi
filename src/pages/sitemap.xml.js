import { getCollection } from 'astro:content';
import { buildSitemap } from '../lib/crawl';
import { isoDate } from '../lib/dates';
import { getPillars, getServices, pillarPath, servicePath } from '../lib/solutions';
import { absoluteUrl, canonicalPath } from '../lib/urls';

/* Static pages are read from the files in this folder, so adding one is
   enough to list it. Dynamic routes ([param]) are added from their data. */
const UNLISTED = ['/404', '/thanks'];
const staticPaths = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((file) => !file.includes('['))
  .map((file) => canonicalPath(file.replace(/^\./, '').replace(/\.astro$/, '.html')))
  .filter((path) => !UNLISTED.includes(path));

const dated = (path, { data }) => {
  const date = data.updated ?? data.published;
  return { path, lastmod: date && isoDate(date) };
};

export async function GET({ site }) {
  const [pillars, services, industries, insights] = await Promise.all([
    getPillars(),
    getServices(),
    getCollection('industries'),
    getCollection('insights'),
  ]);

  const entries = [
    ...staticPaths.map((path) => ({ path })),
    ...pillars.map((pillar) => dated(pillarPath(pillar), pillar)),
    ...services.map((service) => dated(servicePath(service), service)),
    ...industries.map((industry) => dated(`/industries/${industry.id}`, industry)),
    ...insights.map((insight) => dated(`/insights/${insight.id}`, insight)),
  ].map(({ path, lastmod }) => ({ loc: absoluteUrl(path, site), lastmod }));

  return new Response(buildSitemap(entries), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
