import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, page, pages, text } from './helpers.mjs';

const css = readdirSync(DIST, { recursive: true })
  .filter((name) => String(name).endsWith('.css'))
  .map((name) => readFileSync(join(DIST, String(name)), 'utf8'))
  .join('\n');

test('the moving band on the home page can be paused', () => {
  const ticker = page('/').html.match(/<div class="ticker"[\s\S]*?<\/button>/)?.[0] ?? '';
  assert.match(ticker, /<button[^>]*type="button"[^>]*class="ticker__toggle"[^>]*\shidden/);
  assert.match(text(ticker), /Pause/);
  assert.match(css, /\.ticker\.is-paused \.ticker__track\s*\{[^}]*animation-play-state:\s*paused/);
});

test('printing shows content that has not been scrolled to', () => {
  const print = css.slice(css.indexOf('@media print'));
  assert.ok(css.includes('@media print'));
  assert.match(print, /\.js \.reveal[^{]*\{[^}]*opacity:\s*1\s*!important/);
});

for (const { path, html } of pages()) {
  test(`${path} names its tables and their rows`, () => {
    for (const [table] of html.matchAll(/(?:<section[^>]*>)?<table[\s\S]*?<\/table>/g)) {
      assert.match(table, /^<section class="table-scroll" tabindex="0" aria-label="[^"]{8,}"/);
      assert.doesNotMatch(table, /<tr>\s*<td/, 'a row has no header');
      assert.doesNotMatch(table, /<th[^>]*>\s*<\/th>/, 'a header is empty');
    }
  });

  test(`${path} hides the spam trap from screen readers`, () => {
    for (const [tag] of html.matchAll(/<p class="hp"[^>]*>/g)) assert.match(tag, /aria-hidden="true"/);
  });

  test(`${path} loads the script that runs the menus`, () => {
    const scripts = [...html.matchAll(/<script[^>]*type="module"[^>]*src="([^"]+)"/g)].map(([, src]) =>
      readFileSync(join(DIST, src), 'utf8')
    );
    assert.ok(scripts.some((source) => source.includes('.nav-menu-btn')), 'no menu script');
    assert.ok(scripts.some((source) => source.includes('js-ready')), 'nothing tells boot.js it loaded');
  });
}

test('if the scripts never arrive, boot.js gives the plain page back', () => {
  assert.match(readFileSync(join(DIST, 'js/boot.js'), 'utf8'), /js-ready[\s\S]*remove\('js'\)/);
});

test('/contact loads the script that pre-selects a need', () => {
  const { html } = page('/contact');
  const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map(([, src]) => readFileSync(join(DIST, src), 'utf8'));
  assert.ok(scripts.some((source) => source.includes('need')));
});

test('the home page sections have headings', () => {
  const { html } = page('/');
  for (const id of ['operations', 'approach']) {
    assert.match(html, new RegExp(`<section[^>]*id="${id}"(?:(?!</section>)[\\s\\S])*<h2`), id);
  }
});

test('the Solutions button says when you are inside Solutions', () => {
  const button = (path) => page(path).html.match(/<button[^>]*nav-solutions-btn[^>]*>/)[0];
  assert.match(button('/solutions/strategy'), /aria-current="true"/);
  assert.doesNotMatch(button('/about'), /aria-current/);
});
