# Top K Frequent Elements

**LeetCode:** [347 — Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)  
**Độ khó:** Medium

## Đề bài

Trả về `k` phần tử xuất hiện nhiều nhất trong mảng.

## Các cách giải

| File | Ý tưởng | Time | Space |
|------|---------|------|-------|
| `solution-1-brute.js` | Đếm freq rồi sort | O(n log n) | O(n) |
| `solution-2-optimal.js` | Bucket sort theo freq | O(n) | O(n) |
| `solution-3-heap.js` | Min-heap size k | O(n log k) | O(n) |

## Chạy test

```bash
node tests.js
```

## Nộp LeetCode

Copy hàm từ `solution-2-optimal.js`.
