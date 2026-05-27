# Contains Duplicate

**LeetCode:** [217 — Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)  
**Độ khó:** Easy

## Đề bài

Cho mảng `nums`, trả về `true` nếu có phần tử trùng, ngược lại `false`.

## Các cách giải

| File | Ý tưởng | Time | Space |
|------|---------|------|-------|
| `solution-1-brute.js` | So sánh từng cặp | O(n²) | O(1) |
| `solution-2-optimal.js` | Dùng `Set` | O(n) | O(n) |
| `solution-3-sort.js` | Sort rồi so phần tử kề | O(n log n) | O(1)* |

*Sort in-place có thể mutate input.

## Chạy test

```bash
node tests.js
```

## Nộp LeetCode

Copy hàm từ `solution-2-optimal.js`.
