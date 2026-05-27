import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isAnagram as myBrute } from './mine-1-brute.js'
import { isAnagram as brute } from './solution-1-brute.js'
import { isAnagram as optimal } from './solution-2-optimal.js'
import { isAnagram as arraySolution } from './solution-3-array.js'

const cases = [
  { s: 'anagram', t: 'nagaram', expected: true },
  { s: 'rat', t: 'car', expected: false },
  { s: 'a', t: 'ab', expected: false },
]

for (const fn of [myBrute]) {
  for (const { s, t, expected } of cases) {
    test(`${fn.name}("${s}", "${t}")`, () => {
      assert.equal(fn(s, t), expected)
    })
  }
}
