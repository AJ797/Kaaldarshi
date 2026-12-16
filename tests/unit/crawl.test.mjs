import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSitemap } from '../../src/lib/crawl.ts';

test('buildSitemap writes loc and lastmod', () => {
  const xml = buildSitemap([{ loc: 'https://x/a', lastmod: '2026-12-16' }]);
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.match(xml, /<url><loc>https:\/\/x\/a<\/loc><lastmod>2026-12-16<\/lastmod><\/url>/);
});

test('buildSitemap omits lastmod when there is none', () => {
  assert.doesNotMatch(buildSitemap([{ loc: 'https://x/a' }]), /lastmod/);
});

test('buildSitemap escapes XML characters', () => {
  assert.match(buildSitemap([{ loc: 'https://x/a?b&c' }]), /<loc>https:\/\/x\/a\?b&amp;c<\/loc>/);
});
