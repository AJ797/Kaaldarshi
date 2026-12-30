import test from 'node:test';
import assert from 'node:assert/strict';
import { accessibleTables } from '../../src/lib/tables.ts';

const TABLE =
  '<table><thead><tr><th>Passage</th><th>2025</th></tr></thead><tbody><tr><td>Suez</td><td>39</td></tr><tr><td><strong>Hormuz</strong></td><td>86</td></tr></tbody></table>';

test('a table becomes a named region that the keyboard can scroll', () => {
  const html = accessibleTables(`<h2 id="a">The "main" <em>passages</em></h2><p>Text</p>${TABLE}`);
  assert.match(
    html,
    /<section class="table-scroll" tabindex="0" aria-label="Table: The &quot;main&quot; passages"><table>/
  );
  assert.match(html, /<\/table><\/section>$/);
});

test('header cells say what they head', () => {
  const html = accessibleTables(TABLE);
  assert.match(html, /<th scope="col">Passage<\/th><th scope="col">2025<\/th>/);
  assert.match(html, /<th scope="row">Suez<\/th><td>39<\/td>/);
  assert.match(html, /<th scope="row"><strong>Hormuz<\/strong><\/th><td>86<\/td>/);
  assert.match(html, /<thead>/);
});

test('text without a table is untouched', () => {
  assert.equal(accessibleTables('<h2>One</h2><p>Two</p>'), '<h2>One</h2><p>Two</p>');
});
