---
title: "LeetCode 28: Find the First Occurrence in a String"
summary: "Compare windows the size of the target string and return the first matching index."
category: revision
date: "2026-09-26"
tags: [LeetCode, Python, Strings, Sliding Window]
draft: false
---

## Problem

Find the zero-based starting position of the first exact match for `needle` inside `haystack`. If the target string doesn’t appear, return `-1`.

## Approach

Use the length of `needle` as the window size. Compare the substring at each possible starting position, moving one place at a time from left to right. Stop immediately at the first match. A window of length `m` can start as late as index `n - m`, so include that index in the loop.

## Worked example

For `haystack = "bananana"` and `needle = "ana"`, the window at index `0` is `"ban"`, which doesn’t match. The window at index `1` is `"ana"`, so return `1`. Later matches don’t change the answer.

## Python solution

```python
class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        width = len(needle)

        for start in range(len(haystack) - width + 1):
            if haystack[start:start + width] == needle:
                return start

        return -1
```

## Why it works

Every position that can hold the entire target is checked once, in increasing order. If a window matches, every earlier window has already failed. If the loop ends without a match, there is nowhere else the target could start.

## Complexity and edge cases

For string lengths `n` and `m`, this version uses **O((n − m + 1) × m)** worst-case time when `m ≤ n` and **O(m)** temporary space for each Python slice. If the target is longer, no windows are checked. A match at the last possible position is still found: `"notebook"` and `"book"` return `4`.

**Revision takeaway:** When checking fixed-size windows, the last valid start is `n - m`, not `n - m - 1`.

[Original LeetCode problem](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/)
