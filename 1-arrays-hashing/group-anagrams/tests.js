import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupAnagrams as brute } from './solution-1-brute.js';
import { groupAnagrams as optimal } from './solution-2-optimal.js';

const cases = [
  {
    strs: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'],
    expected: [['bat'], ['nat', 'tan'], ['ate', 'eat', 'tea']],
  },
  { strs: [''], expected: [['']] },
  { strs: ['a'], expected: [['a']] },
];

function normalize(groups) {
  return groups
    .map((g) => [...g].sort())
    .sort((a, b) => a.join('').localeCompare(b.join('')));
}

for (const fn of [brute, optimal]) {
  for (const { strs, expected } of cases) {
    test(`${fn.name}(${JSON.stringify(strs)})`, () => {
      assert.deepEqual(normalize(fn(strs)), normalize(expected));
    });
  }
}
