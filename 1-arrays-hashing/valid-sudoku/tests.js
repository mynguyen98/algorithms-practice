import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isValidSudoku as brute } from './solution-1-brute.js';
import { isValidSudoku as optimal } from './solution-2-optimal.js';

const valid = [
  ['5', '3', '.', '.', '7', '.', '.', '.', '.'],
  ['6', '.', '.', '1', '9', '5', '.', '.', '.'],
  ['.', '9', '8', '.', '.', '.', '.', '6', '.'],
  ['8', '.', '.', '.', '6', '.', '.', '.', '3'],
  ['4', '.', '.', '8', '.', '3', '.', '.', '1'],
  ['7', '.', '.', '.', '2', '.', '.', '.', '6'],
  ['.', '6', '.', '.', '.', '.', '2', '8', '.'],
  ['.', '.', '.', '4', '1', '9', '.', '.', '5'],
  ['.', '.', '.', '.', '8', '.', '.', '7', '9'],
];

const invalid = valid.map((row) => [...row]);
invalid[0][0] = '8';

for (const fn of [brute, optimal]) {
  test(`${fn.name} valid board`, () => assert.equal(fn(valid), true));
  test(`${fn.name} invalid board`, () => assert.equal(fn(invalid), false));
}
