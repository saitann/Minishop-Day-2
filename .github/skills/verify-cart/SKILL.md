---
name: verify-cart
description: Use when building or checking one approved MiniShop coupon issue.
---

1. Identify the issue number, its owner, the allowed files and the approval evidence in day2/plan.md.
2. Stop when the plan is not signed, a file belongs to another owner, or a price rule, dependency or Git action needs a human decision.
3. Make only one approved step of one issue.
4. Check the expected and actual results, including the $25.00 boundary and that a rejected change keeps the last valid cart, code and total.
5. Report what passed, what failed, what was skipped and the remaining risk. Do not commit, push or merge.