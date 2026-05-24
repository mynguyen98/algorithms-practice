import { test } from 'node:test';
import assert from 'node:assert/strict';
import { topKFrequent as brute } from './solution-1-brute.js';
import { topKFrequent as optimal } from './solution-2-optimal.js';
import { topKFrequent as heap } from './solution-3-heap.js';

const cases = [
  { nums: [1, 1, 1, 2, 2, 3], k: 2, expected: [1, 2] },
  { nums: [1], k: 1, expected: [1] },
  { nums: [4, 4, 4, 6, 6, 6, 6, 7], k: 2, expected: [6, 4] },
];

function assertTopK(result, expected) {
  assert.equal(result.length, expected.length);
  assert.deepEqual([...result].sort((a, b) => a - b), [...expected].sort((a, b) => a - b));
}

for (const fn of [brute, optimal, heap]) {
  for (const { nums, k, expected } of cases) {
    test(`${fn.name}(${JSON.stringify(nums)}, ${k})`, () => {
      assertTopK(fn(nums, k), expected);
    });
  }
}
