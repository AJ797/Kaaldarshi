import test from 'node:test';
import assert from 'node:assert/strict';
import { PILLARS } from '../fixtures/solutions.mjs';
import { h1, page, text } from './helpers.mjs';

const { html } = page('/');
const main = html.match(/<main[\s\S]*<\/main>/)[0];
const section = (id) => main.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`))?.[0] ?? '';

test('the hero keeps the owner’s words', () => {
  assert.equal(h1(html), 'Our product is information.');
  assert.ok(text(section('top')).includes('Information that aids decisions.'));
  assert.ok(text(section('top')).includes('An information company'));
});

test('the hero links the three arms without vanity counters', () => {
  const index = text(section('top').match(/<nav[^>]*class="pillar-index"[\s\S]*?<\/nav>/)[0]);
  assert.match(index, /Systems & AI Engineering/);
  assert.match(index, /Udant/);
  assert.match(index, /K Research/);
  assert.doesNotMatch(section('top'), /<dl/);
});

test('sections follow the agreed order', () => {
  const ids = [...main.matchAll(/<section[^>]*id="([^"]+)"/g)].map(([, id]) => id);
  assert.deepEqual(ids, [
    'top',
    'what-we-do',
    'solutions',
    'tracks',
    'approach',
    'research',
    'contact',
  ]);
});

test('Solutions comes first among the arms', () => {
  const arms = section('what-we-do');
  assert.ok(arms.indexOf('href="/solutions"') < arms.indexOf('href="/udant"'));
  assert.ok(arms.indexOf('href="/udant"') < arms.indexOf('href="/k-research"'));
});

test('every pillar is one click away', () => {
  for (const { path } of PILLARS) assert.ok(section('solutions').includes(`href="${path}"`), path);
});

test('two tracks sit side by side without a marquee', () => {
  assert.doesNotMatch(main, /data-ticker/);
  assert.ok(text(section('tracks')).includes('Production AI & Data Infrastructure'));
  assert.ok(text(section('tracks')).includes('Operational & Supply-Chain Systems'));
});

test('no single client type is headlined', () => {
  assert.doesNotMatch(text(main), /3PL/i);
});
