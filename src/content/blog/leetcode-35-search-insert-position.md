---
title: "LeetCode 35: Search Insert Position"
summary: "Use binary search to find the first index whose value is at least the target."
category: revision
date: "2026-09-28"
tags: [LeetCode, Python, Arrays, Binary Search]
draft: false
---

## Problem

Given a sorted array of distinct integers and a target, return the target’s index if it exists. Otherwise, return the index where it would go to keep the array sorted. Find the position without inserting anything.

## Approach

Look for the first position whose value is greater than or equal to the target. This is called the **lower bound**. Start with bounds `lo = 0` and `hi = len(nums)`. If the middle value is too small, move `lo` to `mid + 1`. Otherwise, move `hi` to `mid` because the midpoint could still be the answer.

## Worked example

For `nums = [2, 6, 11, 17]` and `target = 10`:

| Bounds `[lo, hi)` | Middle value | Next step |
| --- | --- | --- |
| `[0, 4)` | `11` at index 2 | Move `hi` to 2 |
| `[0, 2)` | `6` at index 1 | Move `lo` to 2 |

The bounds meet at `2`, the position between `6` and `11`.

## Python solution

```python
class Solution:
    def searchInsert(self, nums: list[int], target: int) -> int:
        lo, hi = 0, len(nums)

        while lo < hi:
            mid = lo + (hi - lo) // 2

            if nums[mid] < target:
                lo = mid + 1
            else:
                hi = mid

        return lo
```

## Why it works

Everything before `lo` is strictly less than the target. Everything from `hi` onward is greater than or equal to it. Each comparison preserves those two facts and shrinks the undecided interval. When `lo == hi`, that boundary is the insertion index.

## Complexity and edge cases

Time is **O(log n)** and extra space is **O(1)**. A target smaller than every value returns `0`; a target greater than every value returns `len(nums)`. An exact match returns its existing index.

**Revision takeaway:** Binary search can find a boundary even when the target isn’t present.

[Original LeetCode problem](https://leetcode.com/problems/search-insert-position/)
