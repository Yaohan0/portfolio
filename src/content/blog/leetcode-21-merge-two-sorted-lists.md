---
title: "LeetCode 21: Merge Two Sorted Lists"
summary: "Merge two sorted linked lists by moving the smaller head first, using a dummy node to handle the start."
category: revision
date: "2026-09-24"
tags: [LeetCode, Python, Linked Lists]
draft: false
---

## Problem

You have the heads of two singly linked lists, each already sorted in nondecreasing order. Return the head of one sorted list assembled from their existing nodes. If one list is empty, the other is already the answer.

## Approach

Keep one pointer at the first unused node of each list. The smaller of those two nodes must come next, so attach it and advance only its pointer. A dummy node gives the result a starting point and lets every append use the same code. Once one list runs out, attach the remaining list in one step.

## Worked example

Merge `[-2, 3, 3]` with `[0, 3, 8]`. Take `-2` from the first list, then `0` from the second. When the heads are both `3`, this implementation takes from the first list. After taking both of its remaining nodes, attach the second list’s leftover `[3, 8]`. The result is `[-2, 0, 3, 3, 3, 8]`.

## Python solution

```python
from typing import Optional

# LeetCode provides the ListNode class.
class Solution:
    def mergeTwoLists(
        self, list1: Optional[ListNode], list2: Optional[ListNode]
    ) -> Optional[ListNode]:
        dummy = ListNode()
        tail = dummy

        while list1 is not None and list2 is not None:
            if list1.val <= list2.val:
                tail.next = list1
                list1 = list1.next
            else:
                tail.next = list2
                list2 = list2.next
            tail = tail.next

        tail.next = list1 if list1 is not None else list2
        return dummy.next
```

## Why it works

The nodes appended so far are in sorted order. Since each input is sorted, nothing behind either head can be smaller than that head. Appending the smaller head keeps the result sorted and consumes exactly one node. Once only one input is left, its remaining nodes are already in the right order.

## Complexity and edge cases

Time is **O(m + n)** in the worst case and extra space is **O(1)**: the original nodes are reused. Two empty lists return `None`, and equal values are kept rather than deduplicated.

**Revision takeaway:** A dummy head is useful when an algorithm builds a linked list whose first node isn’t known in advance.

[Original LeetCode problem](https://leetcode.com/problems/merge-two-sorted-lists/)
