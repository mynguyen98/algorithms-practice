import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productExceptSelf as prefixSuffix } from './solution-1-prefix-suffix.js';
import { productExceptSelf as optimal } from './solution-2-optimal.js';

const cases = [
  { nums: [1, 2, 3, 4], expected: [24, 12, 8, 6] },
  { nums: [-1, 1, 0, -3, 3], expected: [0, 0, 9, 0, 0] },
  { nums: [2, 3], expected: [3, 2] },
];

function assertProductEqual(actual, expected) {
  assert.equal(actual.length, expected.length);
  for (let i = 0; i < actual.length; i++) {
    assert.ok(actual[i] == expected[i], `index ${i}: ${actual[i]} != ${expected[i]}`);
  }
}

for (const fn of [prefixSuffix, optimal]) {
  for (const { nums, expected } of cases) {
    test(`${fn.name}(${JSON.stringify(nums)})`, () => {
      assertProductEqual(fn(nums), expected);
    });
  }
}
