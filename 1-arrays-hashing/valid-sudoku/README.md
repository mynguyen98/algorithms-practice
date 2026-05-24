# Valid Sudoku

**LeetCode:** [36 — Valid Sudoku](https://leetcode.com/problems/valid-sudoku/)  
**Độ khó:** Medium

## Đề bài

Kiểm tra bảng Sudoku 9×9 có hợp lệ không (không cần giải).

## Các cách giải

| File | Ý tưởng | Time | Space |
|------|---------|------|-------|
| `solution-1-brute.js` | Mỗi ô kiểm tra row/col/box | O(81²) ≈ O(1) | O(1) |
| `solution-2-optimal.js` | 1 pass, 3 Set cho row/col/box | O(81) ≈ O(1) | O(1) |

## Chạy test

```bash
node tests.js
```

## Nộp LeetCode

Copy hàm từ `solution-2-optimal.js`.
