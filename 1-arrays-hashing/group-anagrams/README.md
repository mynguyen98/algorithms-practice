# Group Anagrams

**LeetCode:** [49 — Group Anagrams](https://leetcode.com/problems/group-anagrams/)  
**Độ khó:** Medium

## Đề bài

Nhóm các chuỗi là anagram của nhau.

## Các cách giải

| File | Ý tưởng | Time | Space |
|------|---------|------|-------|
| `solution-1-brute.js` | Sort làm key + Map | O(n · k log k) | O(n · k) |
| `solution-2-optimal.js` | Count array 26 làm key | O(n · k) | O(n · k) |

*k = độ dài chuỗi trung bình.

## Chạy test

```bash
node tests.js
```

## Nộp LeetCode

Copy hàm từ `solution-2-optimal.js`.
