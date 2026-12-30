/** URL helpers. One definition of a page's clean path, used by canonicals,
    og:url, the sitemap, redirects and the tests, so they cannot disagree. */

/** The path a built file is served at: no .html, no index, no trailing slash. */
export function canonicalPath(pathname: string): string {
  const clean = pathname
    .replace(/\.html$/, '')
    .replace(/\/index$/, '/')
    .replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function absoluteUrl(path: string, site: string | URL): string {
  return new URL(path, site).href;
}
