# Product of Array Except Self

**LeetCode:** [238 — Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/)  
**Độ khó:** Medium

## Đề bài

Trả về mảng `output` với `output[i]` = tích tất cả phần tử trừ `nums[i]`. Không dùng phép chia.

## Các cách giải

| File | Ý tưởng | Time | Space |
|------|---------|------|-------|
| `solution-1-prefix-suffix.js` | 2 mảng prefix + suffix | O(n) | O(n) |
| `solution-2-optimal.js` | 1 pass trái + 1 pass phải | O(n) | O(1)* |

*Không tính mảng output.

## Chạy test

```bash
node tests.js
```

## Nộp LeetCode

Copy hàm từ `solution-2-optimal.js`.
