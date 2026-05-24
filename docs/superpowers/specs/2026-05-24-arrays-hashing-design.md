# Arrays & Hashing — Design Spec

**Date:** 2026-05-24  
**Status:** Approved  
**Language:** JavaScript (ES modules)

## Goal

Create a local study repo for NeetCode **Arrays & Hashing** (9 problems). Each problem lives in its own folder with multiple solutions (brute + optimal), Node native tests, and README linking to LeetCode.

## Folder Structure

```
e:\study\algorithms\
├── README.md
├── package.json                      # "type": "module"
└── 1-arrays-hashing/
    ├── README.md
    └── <slug>/
        ├── README.md
        ├── solution-1-brute.js
        ├── solution-2-optimal.js
        ├── solution-3-*.js           # optional, when pedagogically useful
        └── tests.js                  # node:test + assert
```

## Conventions

- **Slug naming:** kebab-case matching LeetCode title (no numeric prefix).
- **Solution files:** export LeetCode-compatible function signatures.
- **Tests:** run with `node tests.js` inside each problem folder.
- **README (problem):** Vietnamese explanation, LeetCode link, complexity table.
- **README (code):** English function names and inline comments.

## Where to Practice

| Platform | Purpose |
|----------|---------|
| [LeetCode](https://leetcode.com) | Submit and get judged |
| [NeetCode.io](https://neetcode.io/roadmap) | Roadmap + video explanations |
| Local repo | Store multiple approaches + offline tests |

## Problem Map

| Slug | LeetCode | Difficulty |
|------|----------|------------|
| contains-duplicate | [217](https://leetcode.com/problems/contains-duplicate/) | Easy |
| valid-anagram | [242](https://leetcode.com/problems/valid-anagram/) | Easy |
| two-sum | [1](https://leetcode.com/problems/two-sum/) | Easy |
| group-anagrams | [49](https://leetcode.com/problems/group-anagrams/) | Medium |
| top-k-frequent-elements | [347](https://leetcode.com/problems/top-k-frequent-elements/) | Medium |
| encode-and-decode-strings | [271](https://leetcode.com/problems/encode-and-decode-strings/) | Medium |
| product-of-array-except-self | [238](https://leetcode.com/problems/product-of-array-except-self/) | Medium |
| valid-sudoku | [36](https://leetcode.com/problems/valid-sudoku/) | Medium |
| longest-consecutive-sequence | [128](https://leetcode.com/problems/longest-consecutive-sequence/) | Medium |

## Solutions Per Problem

| Problem | Solution 1 (brute) | Solution 2 (optimal) | Solution 3 (optional) |
|---------|-------------------|----------------------|------------------------|
| Contains Duplicate | Nested loop O(n²) | Set O(n) | Sort adjacent O(n log n) |
| Valid Anagram | Sort both strings | Hash map char count | Fixed array 26 slots |
| Two Sum | Double loop O(n²) | HashMap complement O(n) | — |
| Group Anagrams | Sort key + Map | Count array key + Map | — |
| Top K Frequent | Sort by frequency | Bucket sort O(n) | Min-heap size k |
| Encode/Decode Strings | Length-prefix encoding | — | — |
| Product Except Self | Prefix/suffix arrays | Left+right pass O(1) extra | — |
| Valid Sudoku | Per-cell validation | Single pass 3 hash sets | — |
| Longest Consecutive | Sort O(n log n) | HashSet start-of-sequence O(n) | — |

## Test Pattern

Each `tests.js` imports all solution files, runs shared test cases via `node:test` and `node:assert/strict`. No external dependencies.

## Out of Scope

- Jest or other test frameworks
- CI/CD pipeline
- Automated LeetCode submission
