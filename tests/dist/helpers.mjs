import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { canonicalPath } from '../../src/lib/urls.ts';

/** The origin tests/build.mjs builds with. */
export const SITE = 'https://kaaldarshi.systems';

export const DIST = fileURLToPath(new URL('../../dist/', import.meta.url));

/** Every built page, with the clean path it is meant to be served at. */
export function pages() {
  return readdirSync(DIST, { recursive: true })
    .filter((name) => String(name).endsWith('.html'))
    .map((name) => {
      const file = join(DIST, String(name));
      const path = canonicalPath('/' + relative(DIST, file).split(sep).join('/'));
      return { file, path, html: readFileSync(file, 'utf8') };
    });
}

export function page(path) {
  const found = pages().find((p) => p.path === path);
  if (!found) throw new Error(`No built page at ${path}`);
  return found;
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ' };

export const decode = (s) =>
  s.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, name) => ENTITIES[name]);

/** Visible text: scripts dropped, tags stripped, whitespace collapsed. */
export const text = (html) =>
  decode(
    html
      .replace(/<head[\s\S]*?<\/head>/gi, ' ')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();

/** The page without its header and footer, which link everywhere. */
export const main = (html) => html.match(/<main[\s\S]*<\/main>/)[0];

/** Attribute `name` of the first tag matching `tagRe`, or null. */
export function attr(html, tagRe, name) {
  const tag = html.match(tagRe)?.[0];
  const value = tag?.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
  return value === undefined ? null : decode(value);
}

export const title = (html) => decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');

export const h1 = (html) => text(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '');

export const jsonLd = (html) =>
  [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(([, body]) => JSON.parse(body));
