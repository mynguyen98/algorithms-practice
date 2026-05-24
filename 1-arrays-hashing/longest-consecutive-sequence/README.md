# Longest Consecutive Sequence

**LeetCode:** [128 — Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/)  
**Độ khó:** Medium

## Đề bài

Tìm độ dài dãy số liên tiếp dài nhất (không cần liên tiếp trong mảng).

## Các cách giải

| File | Ý tưởng | Time | Space |
|------|---------|------|-------|
| `solution-1-brute.js` | Sort rồi đếm dãy | O(n log n) | O(n) |
| `solution-2-optimal.js` | HashSet, chỉ bắt đầu từ đầu dãy | O(n) | O(n) |

**Key insight:** Chỉ bắt đầu đếm khi `num - 1` không có trong set → tránh đếm trùng.

## Chạy test

```bash
node tests.js
```

## Nộp LeetCode

Copy hàm từ `solution-2-optimal.js`.
