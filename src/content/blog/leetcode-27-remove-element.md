---
title: "LeetCode 27: Remove Element"
summary: "Use separate read and write pointers to keep the right values in the original array."
category: revision
date: "2026-09-25"
tags: [LeetCode, Python, Arrays, Two Pointers]
draft: false
---

## Problem

Exclude every occurrence of a target value from an array without building another array. Return the number of elements kept, `k`, and put those elements in the first `k` positions of the original array. The values beyond that prefix don’t matter.

## Approach

The read index visits every element. The write index, `k`, marks the next slot for a value we want to keep. If the current element equals the target, skip it. Otherwise, copy it to `nums[k]` and advance `k`. This also preserves the order of the kept elements, though the problem doesn’t require it.

## Worked example

With `nums = [5, 1, 5, 7, 1]` and `val = 5`, skip the first `5`, write `1` into slot `0`, and skip the second `5`. Then write `7` into slot `1` and the last `1` into slot `2`. Return `3`; the valid prefix is `[1, 7, 1]`.

## Python solution

```python
class Solution:
    def removeElement(self, nums: list[int], val: int) -> int:
        k = 0

        for read in range(len(nums)):
            if nums[read] != val:
                nums[k] = nums[read]
                k += 1

        return k
```

## Why it works

Before each iteration, `nums[:k]` contains exactly the kept values from the portion already scanned. The write index never moves ahead of the read index, so a write can’t overwrite a value we haven’t examined yet. After the last iteration, `k` is both the next write position and the number of kept values.

## Complexity and edge cases

The scan takes **O(n)** time and **O(1)** extra space. An empty array or an array containing only the target returns `0`. If the target is absent, the entire array remains valid. The array doesn’t have to shrink.

**Revision takeaway:** Use a read pointer and a write pointer when you need to filter an array in place.

[Original LeetCode problem](https://leetcode.com/problems/remove-element/)
