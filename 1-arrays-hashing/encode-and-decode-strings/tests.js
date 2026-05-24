import { test } from 'node:test';
import assert from 'node:assert/strict';
import { encode as encode1, decode as decode1 } from './solution-1-length-prefix.js';
import { encode as encode2, decode as decode2 } from './solution-2-delimiter.js';

const cases = [
  [''],
  ['hello', 'world'],
  ['we', 'say', ':', 'yes'],
  ['#', 'a#b', 'longstringhere'],
];

for (const [encode, decode] of [
  [encode1, decode1],
  [encode2, decode2],
]) {
  for (const strs of cases) {
    test(`${encode.name} -> ${decode.name}(${JSON.stringify(strs)})`, () => {
      assert.deepEqual(decode(encode(strs)), strs);
    });
  }
}
