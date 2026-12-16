/** Files crawlers read: Netlify redirects and the sitemap. */
import { canonicalPath } from './urls.ts';

/** Netlify serves dist/udant.html at both /udant and /udant.html. These rules
    send the second to the first; "!" applies them even though the file exists. */
export function buildRedirects(pathnames: string[], extra: string[] = []): string {
  const rules = pathnames
    .map((pathname) => canonicalPath(`/${pathname.replace(/^\//, '')}`))
    .filter((path) => path !== '/404')
    .map((path) => `${path === '/' ? '/index' : path}.html ${path} 301!`);
  return [...rules, ...extra].join('\n') + '\n';
}

export interface SitemapEntry {
  loc: string;
  /** YYYY-MM-DD */
  lastmod?: string;
}

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function buildSitemap(entries: SitemapEntry[]): string {
  const urls = entries.map(({ loc, lastmod }) => {
    const date = lastmod ? `<lastmod>${lastmod}</lastmod>` : '';
    return `  <url><loc>${escapeXml(loc)}</loc>${date}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}
