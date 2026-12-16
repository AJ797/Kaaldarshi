import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { DIST, attr, page, pages, title } from './helpers.mjs';

const built = pages();
const paths = new Set(built.map((p) => p.path));

const TITLES = {
  '/': 'Kaaldarshi — Data Systems, Analytics and Intelligence',
  '/udant': 'Udant — Intelligence Analysis Platform | Kaaldarshi',
  '/k-research': 'K Research — the research arm of Kaaldarshi',
};

for (const { path, html } of built) {
  test(`${path} satisfies the CSP`, () => {
    assert.doesNotMatch(html, /\sstyle="/, 'inline style attribute');
    assert.doesNotMatch(html, /<style/, 'inline style block');
    assert.doesNotMatch(html, /(src|href)="data:/, 'data: URI');
    assert.doesNotMatch(html, /\son[a-z]+="/, 'inline event handler');
    for (const [tag] of html.matchAll(/<script[^>]*>/g)) {
      assert.match(tag, /src="\/(?!\/)[^"]+"|type="application\/ld\+json"/, `script: ${tag}`);
    }
    for (const [tag] of html.matchAll(/<link[^>]*rel="(?:stylesheet|preload|icon)"[^>]*>|<img[^>]*>/g)) {
      assert.match(tag, /(?:href|src)="\/(?!\/)/, `loads from another origin: ${tag}`);
    }
  });

  test(`${path} has one H1, a title and a usable description`, () => {
    assert.equal([...html.matchAll(/<h1[\s>]/g)].length, 1);
    assert.ok(title(html).length > 0);
    assert.ok(title(html).length <= 60, `title is ${title(html).length} characters`);
    const description = attr(html, /<meta[^>]*name="description"[^>]*>/, 'content') ?? '';
    assert.ok(description.length > 0 && description.length <= 155, `${description.length} characters`);
  });

  test(`${path} has no broken internal links`, () => {
    for (const [, href] of html.matchAll(/<a\s[^>]*href="([^"]*)"/g)) {
      if (/^(https?:|mailto:)/.test(href)) continue;
      const [pathname, hash] = href.split('?')[0].split('#');
      const target = pathname || path;
      assert.doesNotMatch(target, /\.html$/, `links to a .html URL: ${href}`);
      const isAsset = extname(target) !== '' && existsSync(join(DIST, target));
      assert.ok(paths.has(target) || isAsset, `broken link: ${href}`);
      if (hash && !isAsset) {
        assert.match(page(target).html, new RegExp(`\\sid="${hash}"`), `no #${hash} on ${target}`);
      }
    }
  });
}

test('the Udant form is set up for Netlify Forms', () => {
  const form = page('/udant').html.match(/<form[^>]*name="udant-access"[^>]*>/)?.[0] ?? '';
  for (const setting of ['method="POST"', 'action="/thanks"', 'data-netlify="true"', 'netlify-honeypot="bot-field"']) {
    assert.ok(form.includes(setting), setting);
  }
});

test('titles and descriptions are unique', () => {
  const descriptions = built.map(({ html }) => attr(html, /<meta[^>]*name="description"[^>]*>/, 'content'));
  assert.equal(new Set(built.map(({ html }) => title(html))).size, built.length);
  assert.equal(new Set(descriptions).size, built.length);
});

for (const [path, expected] of Object.entries(TITLES)) {
  test(`${path} carries its search title`, () => {
    assert.equal(title(page(path).html), expected);
  });
}

test('built stylesheets contain no data: URIs', () => {
  const dir = join(DIST, '_astro');
  for (const name of readdirSync(dir).filter((n) => n.endsWith('.css'))) {
    assert.doesNotMatch(readFileSync(join(dir, name), 'utf8'), /url\(["']?data:/, name);
  }
});
