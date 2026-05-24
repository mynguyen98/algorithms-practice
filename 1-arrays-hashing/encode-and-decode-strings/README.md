# Encode and Decode Strings

**LeetCode:** [271 — Encode and Decode Strings](https://leetcode.com/problems/encode-and-decode-strings/)  
**Độ khó:** Medium

## Đề bài

Thiết kế encode/decode để chuyển `string[]` ↔ `string` mà không mất dữ liệu.

## Các cách giải

| File | Ý tưởng | Time | Space |
|------|---------|------|-------|
| `solution-1-length-prefix.js` | `length#content` nối chuỗi | O(n) | O(n) |
| `solution-2-delimiter.js` | Dùng delimiter hiếm `\u001F` | O(n) | O(n) |

**Key insight:** Không dùng delimiter thường (`#`, `,`) vì có thể xuất hiện trong input. Length-prefix an toàn.

## Chạy test

```bash
node tests.js
```

## Nộp LeetCode

Copy cả `encode` và `decode` từ `solution-1-length-prefix.js`.
