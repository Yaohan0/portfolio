---
title: "LeetCode 66: Plus One"
summary: "Add one directly to an array of digits by carrying from right to left."
category: revision
date: "2026-10-02"
tags: [LeetCode, Python, Arrays, Carry]
draft: false
---

## Problem

The array stores a nonnegative integer one digit at a time, with the most significant digit first. Add one and return the new array. The result can be one digit longer than the input.

## Approach

Start at the rightmost digit. If it’s below `9`, increment it and finish. If it’s `9`, write `0` and carry one to the next position on the left. If the carry passes the first position, every original digit was `9`, so prepend `1` to the zeros. There’s no need to convert the digit array into a string or an integer.

## Worked example

Start with `[4, 9, 9]`. The last `9` becomes `0`, and the next `9` becomes `0` too. The carry reaches the `4`, which becomes `5`. Return `[5, 0, 0]`.

## Python solution

```python
class Solution:
    def plusOne(self, digits: list[int]) -> list[int]:
        for i in range(len(digits) - 1, -1, -1):
            if digits[i] < 9:
                digits[i] += 1
                return digits

            digits[i] = 0

        return [1] + digits
```

## Why it works

Every trailing `9` becomes `0` and leaves one unresolved carry. The first digit below `9` absorbs that carry, so all digits to its left stay the same. If there’s no such digit, the correct result has a new leading `1`.

## Complexity and edge cases

Time is **O(n)** in the worst case. The loop itself uses **O(1)** extra space and updates the array directly. The all-nines case allocates a new **O(n)** output list. For example, `[9, 9]` returns `[1, 0, 0]`, and `[0]` returns `[1]`.

**Revision takeaway:** For digit-array arithmetic, handle the carry exactly as you would on paper, from right to left.

[Original LeetCode problem](https://leetcode.com/problems/plus-one/)
