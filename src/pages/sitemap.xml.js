import { buildSitemap } from '../lib/crawl';
import { absoluteUrl, canonicalPath } from '../lib/urls';

/* Static pages are read from the files in this folder, so adding one is
   enough to list it. Dynamic routes ([param]) are added from their data. */
const UNLISTED = ['/404', '/thanks'];
const staticPaths = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((file) => !file.includes('['))
  .map((file) => canonicalPath(file.replace(/^\./, '').replace(/\.astro$/, '.html')))
  .filter((path) => !UNLISTED.includes(path));

export function GET({ site }) {
  const entries = staticPaths.map((path) => ({ loc: absoluteUrl(path, site) }));

  return new Response(buildSitemap(entries), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
