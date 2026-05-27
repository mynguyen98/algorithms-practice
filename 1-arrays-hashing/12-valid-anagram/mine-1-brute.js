export function isAnagram(s, t) {
  if (s.length !== t.length) return false
  let compareT = t
  for (let i = 0; i < s.length; i++) {
    const index = compareT.indexOf(s[i])
    if (index === -1) return false
    if (t.includes(s[i])) {
      compareT = compareT.slice(0, index) + compareT.slice(index + 1)
    }
  }

  return compareT.length === 0
}
