import { test } from 'node:test';
import assert from 'node:assert/strict';
import { longestConsecutive as brute } from './solution-1-brute.js';
import { longestConsecutive as optimal } from './solution-2-optimal.js';

const cases = [
  { nums: [100, 4, 200, 1, 3, 2], expected: 4 },
  { nums: [0, 3, 7, 2, 5, 8, 4, 6, 0, 1], expected: 9 },
  { nums: [], expected: 0 },
  { nums: [1, 2, 0, 1], expected: 3 },
];

for (const fn of [brute, optimal]) {
  for (const { nums, expected } of cases) {
    test(`${fn.name}(${JSON.stringify(nums)})`, () => {
      assert.equal(fn(nums), expected);
    });
  }
}
