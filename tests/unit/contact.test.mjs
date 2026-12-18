import test from 'node:test';
import assert from 'node:assert/strict';
import { NEEDS, pickNeed } from '../../src/lib/contact.ts';

const allowed = NEEDS.map((need) => need.value);

test('pickNeed accepts a listed value', () => {
  assert.equal(pickNeed('solutions-strategy', allowed), 'solutions-strategy');
});

test('pickNeed rejects values not in the list', () => {
  for (const value of ['<script>', 'solutions', '', 'toString', null]) {
    assert.equal(pickNeed(value, allowed), null);
  }
});

test('NEEDS covers the six pillars, the other arms and everything else', () => {
  assert.deepEqual(allowed, [
    'solutions-data-engineering',
    'solutions-business-systems',
    'solutions-analytics-ai',
    'solutions-operational-intelligence',
    'solutions-platform-operations',
    'solutions-strategy',
    'udant',
    'research',
    'other',
  ]);
});
