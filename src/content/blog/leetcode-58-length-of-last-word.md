---
title: "LeetCode 58: Length of Last Word"
summary: "Use Python's whitespace-aware split to find the final word despite extra spaces."
category: revision
date: "2026-10-01"
tags: [LeetCode, Python, Strings]
draft: false
---

## Problem

Return the length of the final word in a string containing words and spaces. Spaces at either end of the string, or repeated spaces between words, don’t count. The input for this problem always contains at least one word.

## Approach

Call `split()` with no separator. Python skips leading and trailing whitespace and treats runs of whitespace as a single boundary. The last list element, `words[-1]`, is the final word. In contrast, `split(" ")` can leave empty strings after trailing spaces.

## Worked example

For `"  check   the answer  "`, calling `split()` gives `["check", "the", "answer"]`. The last word is `"answer"`, so return `6`.

## Python solution

```python
class Solution:
    def lengthOfLastWord(self, s: str) -> int:
        words = s.split()
        return len(words[-1])
```

## Why it works

Splitting without a separator produces the words in their original order and drops empty pieces. The last item is therefore the final word, regardless of how many spaces come after it.

## Complexity and edge cases

The split takes **O(n)** time and **O(n)** extra space in the worst case. The same code handles one word and words followed by many spaces. If memory matters, scan backwards: skip trailing spaces, then count characters until you see another space or reach the start. That alternative still takes at most **O(n)** time and uses **O(1)** extra space.

**Revision takeaway:** In Python, `split()` and `split(" ")` behave differently when the input contains repeated spaces.

[Original LeetCode problem](https://leetcode.com/problems/length-of-last-word/)
