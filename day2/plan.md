# MiniShop product plan

**Decision** Approved. All three owners agreed to this written plan.
**Approvers and time** A Marian ___  B Bassant ___  C Salma ___
**Client problem** Shoppers cannot see what a coupon saves them before they order, so they cannot trust the final price.
**How the shopper benefits** They see the subtotal, saving and total, and a failed attempt or a reload never changes the price silently.
**Out of scope** Login, payment, checkout, loyalty points, more than one coupon, deployment, new dependencies and product-data changes.
**Question for the next usability session** Can a shopper predict the new total when they remove the pen, without being told about the $25 minimum?

| Priority and issue | Owner and reviewer | Observable behavior | Files or functions | Dependency | First failing check |
| --- | --- | --- | --- | --- | --- |
| A / #2 Apply | Marian, reviewed by Salma | $27.00 with SAVE10 shows $2.70 saved and $24.30 due. $25.00 shows $2.50 saved and $22.50 due. False prices are ignored. | `quote.js`: `quote()`, `discountForSubtotal()`, `checkCode()` (first version). `public/app.js`: `update()`, Apply control and price display. `public/index.html`, `public/style.css` | None | `e2e/apply.spec.js` A1, plus `day2/boundary.test.js` |
| B / #3 Protect | Bassant, reviewed by Marian | OLD10, an unknown code or a third notebook shows a reason and keeps the last valid cart, code and total. | `quote.js`: `checkCode()` after A merges. `public/app.js`: `change()` and the warning text | #2 | `e2e/protect.spec.js` B1. B2 already passes at $27.00, so also check it with SAVE10 active at $24.30. |
| C / #1 Restore | Salma, reviewed by Bassant | Cart and code survive a reload. The saving follows the $25 minimum. The code can be removed. | `public/app.js`: `start()`, `saveState()`, `loadState()`, Remove code control. `public/index.html` for that control | #2, then #3 | `e2e/restore.spec.js` C1 |

## Shared interface

- **Existing request that must keep working:** `POST /api/quote` with the Day 1 array still returns `totalCents`.
- **New request:** `{ items, code }`, with `code` optional. Success returns `subtotalCents`, `discountCents`, `totalCents` and the normalized `code`. An invalid request returns HTTP 400 with a useful `error`.
- **Clock, price and stock:** owned by the server. Fixed classroom date 2027-01-15 UTC. OLD10 expired on 2027-01-01 UTC. SAVE10 expires on 2027-02-01 UTC.
- **Agreed before branching:**
  - `update(nextCart, nextCode)` belongs to Marian. It changes the cart, code and prices on screen only after the server accepts the quote. B and C call it and do not rewrite it.
  - `checkCode(code)`: in A it accepts only blank or SAVE10 and rejects everything else. After A merges, Bassant takes it over and adds the expiry dates and clear reasons.
  - `saveState()` and `loadState()` belong to Salma. In A, Marian keeps the existing cart saving unchanged. After B merges, Salma replaces it, and Marian agrees to the one line in `update()` that calls `saveState()`.
  - An old Day 1 saved cart still loads, with no code.
  - Labels: "Coupon code", "Apply", "Remove code", "Subtotal", "Savings", "Total".
- **Saving and total:** 2499 cents saves 0, total 2499. 2500 saves 250, total 2250. 2505 saves 251, total 2254.
- **Undoing an unwanted edit:** stop the agent, read `git diff`, and restore only your own file. Never force-push.

## Order

1. Marian builds and merges A. Salma reviews.
2. Bassant and Salma write their tests meanwhile, but do not change shared functions.
3. Bassant syncs from `mvp`, then builds and merges B. Marian reviews.
4. Salma syncs from `mvp`, then builds and merges C. Bassant reviews.
5. Run `node --test` and the full browser suite on `mvp`.

## Human review

Copilot suggested using only an existing Node check as A's first failing test. We changed it to add `e2e/apply.spec.js` because the page and the server must show the same price.

Copilot suggested no owner for the server-side code check, and left saving the code as an open question. We changed both by naming `checkCode()`, `saveState()` and `loadState()` and their owners, because two people editing the same function would cause conflicts. We will ask again if a slice needs a change to `update()`.

## Evidence

- **Which issue did the tool actually read?** Issue #2 through the `github-issues` MCP server. It returned the title, the reviewer and A1, which matched GitHub.
- **Which browser steps did the tool actually perform?** Through Playwright MCP it added two notebooks and a pen and tried a third notebook. It reported "Not enough stock.", 2 notebooks, 1 pen and $27.00.
- **Which steps were manual or unavailable?** ___