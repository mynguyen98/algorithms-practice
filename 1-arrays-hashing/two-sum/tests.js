import { test } from 'node:test';
import assert from 'node:assert/strict';
import { twoSum as brute } from './solution-1-brute.js';
import { twoSum as optimal } from './solution-2-optimal.js';

const cases = [
  { nums: [2, 7, 11, 15], target: 9, expected: [0, 1] },
  { nums: [3, 2, 4], target: 6, expected: [1, 2] },
  { nums: [3, 3], target: 6, expected: [0, 1] },
];

function assertTwoSum(result, nums, target) {
  assert.equal(result.length, 2);
  const [i, j] = result;
  assert.notEqual(i, j);
  assert.equal(nums[i] + nums[j], target);
}

for (const fn of [brute, optimal]) {
  for (const { nums, target, expected } of cases) {
    test(`${fn.name}(${JSON.stringify(nums)}, ${target})`, () => {
      const result = fn(nums, target);
      assert.deepEqual(result, expected);
      assertTwoSum(result, nums, target);
    });
  }
}
