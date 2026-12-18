import test from 'node:test';
import assert from 'node:assert/strict';
import { canonicalPath, absoluteUrl } from '../../src/lib/urls.ts';

test('canonicalPath maps the home page variants to /', () => {
  assert.equal(canonicalPath('/index.html'), '/');
  assert.equal(canonicalPath('/'), '/');
});

test('canonicalPath drops .html and trailing slashes', () => {
  assert.equal(canonicalPath('/udant.html'), '/udant');
  assert.equal(canonicalPath('/udant'), '/udant');
  assert.equal(canonicalPath('/udant/'), '/udant');
});

test('canonicalPath handles nested pages and nested index files', () => {
  assert.equal(canonicalPath('/solutions/index.html'), '/solutions');
  assert.equal(
    canonicalPath('/solutions/data-engineering/data-modeling.html'),
    '/solutions/data-engineering/data-modeling'
  );
});

test('canonicalPath leaves slugs that merely contain "index" alone', () => {
  assert.equal(canonicalPath('/insights/price-index.html'), '/insights/price-index');
});

test('absoluteUrl joins a path to the site origin', () => {
  assert.equal(absoluteUrl('/', 'https://kaaldarshi.systems'), 'https://kaaldarshi.systems/');
  assert.equal(
    absoluteUrl('/udant', 'https://kaaldarshi.systems/'),
    'https://kaaldarshi.systems/udant'
  );
});
