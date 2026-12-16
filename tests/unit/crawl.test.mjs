import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRedirects, buildSitemap } from '../../src/lib/crawl.ts';

test('buildRedirects sends every .html twin to its clean path', () => {
  const rules = buildRedirects(['', 'udant', 'solutions/data-engineering/data-modeling']);
  assert.equal(
    rules,
    [
      '/index.html / 301!',
      '/udant.html /udant 301!',
      '/solutions/data-engineering/data-modeling.html /solutions/data-engineering/data-modeling 301!',
      '',
    ].join('\n')
  );
});

test('buildRedirects accepts pathnames with slashes at either end', () => {
  assert.equal(buildRedirects(['/udant/']), '/udant.html /udant 301!\n');
});

test('buildRedirects leaves the 404 page alone', () => {
  assert.equal(buildRedirects(['404']), '\n');
});

test('buildRedirects appends extra rules verbatim', () => {
  assert.match(
    buildRedirects(['udant'], ['/industries /industries/logistics 301']),
    /^\/industries \/industries\/logistics 301$/m
  );
});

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
