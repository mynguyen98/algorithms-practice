/**
 * @param {string[]} strs
 * @return {string}
 */
export function encode(strs) {
  return strs.map((s) => `${s.length}#${s}`).join('');
}

/**
 * @param {string} s
 * @return {string[]}
 */
export function decode(s) {
  const result = [];
  let i = 0;
  while (i < s.length) {
    let j = i;
    while (s[j] !== '#') j++;
    const len = Number(s.slice(i, j));
    i = j + 1;
    result.push(s.slice(i, i + len));
    i += len;
  }
  return result;
}
