import { test } from 'node:test'
import assert from 'node:assert/strict'
// import { containsDuplicate as brute } from './mine-1-brute.js'
// import { containsDuplicate as brute } from './solution-1-brute.js'
import { containsDuplicate as optimal } from './mine-2-optimal.js'
// import { containsDuplicate as sortSolution } from './solution-3-sort.js'

const cases = [
  { nums: [1, 2, 3, 1], expected: true },
  { nums: [1, 2, 3, 4], expected: false },
  { nums: [1, 1, 1, 3, 3, 4, 3, 2, 4, 2], expected: true },
]

for (const fn of [optimal]) {
  for (const { nums, expected } of cases) {
    test(`${fn.name}(${JSON.stringify(nums)})`, () => {
      assert.equal(fn([...nums]), expected)
    })
  }
}
