# Valid Anagram

**LeetCode:** [242 — Valid Anagram](https://leetcode.com/problems/valid-anagram/)  
**Độ khó:** Easy

## Đề bài

Hai chuỗi `s` và `t` là anagram nếu dùng cùng các ký tự với số lượng bằng nhau.

## Các cách giải

| File | Ý tưởng | Time | Space |
|------|---------|------|-------|
| `solution-1-brute.js` | Sort cả hai chuỗi | O(n log n) | O(n) |
| `solution-2-optimal.js` | HashMap đếm ký tự | O(n) | O(1)* |
| `solution-3-array.js` | Mảng 26 ô (a-z) | O(n) | O(1) |

*Map size tối đa 26 ký tự.

## Chạy test

```bash
node tests.js
```

## Nộp LeetCode

Copy hàm từ `solution-2-optimal.js` hoặc `solution-3-array.js`.
