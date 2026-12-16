import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, attr, pages } from './helpers.mjs';

/** Width and height from a PNG's IHDR chunk. */
function pngSize(name) {
  const bytes = readFileSync(join(DIST, name));
  assert.equal(bytes.toString('latin1', 1, 4), 'PNG', `${name} is not a PNG`);
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

test('the share image is a 1200x630 PNG', () => {
  assert.deepEqual(pngSize('og.png'), [1200, 630]);
});

test('the logo is a 512x512 PNG', () => {
  assert.deepEqual(pngSize('logo.png'), [512, 512]);
});

for (const { path, html } of pages()) {
  test(`${path} shares the PNG image`, () => {
    for (const property of ['og:image', 'twitter:image']) {
      const key = property.startsWith('og') ? 'property' : 'name';
      const url = attr(html, new RegExp(`<meta[^>]*${key}="${property}"[^>]*>`), 'content');
      assert.equal(new URL(url).pathname, '/og.png');
    }
  });
}
