# Two Sum

**LeetCode:** [1 — Two Sum](https://leetcode.com/problems/two-sum/)  
**Độ khó:** Easy

## Đề bài

Tìm 2 chỉ số `i`, `j` sao cho `nums[i] + nums[j] === target`. Đảm bảo có đúng 1 cặp.

## Các cách giải

| File | Ý tưởng | Time | Space |
|------|---------|------|-------|
| `solution-1-brute.js` | Duyệt mọi cặp | O(n²) | O(1) |
| `solution-2-optimal.js` | HashMap lưu complement | O(n) | O(n) |

**Key insight:** Với mỗi `nums[i]`, complement = `target - nums[i]`. Nếu complement đã thấy → trả về indices.

## Chạy test

```bash
node tests.js
```

## Nộp LeetCode

Copy hàm từ `solution-2-optimal.js`.
