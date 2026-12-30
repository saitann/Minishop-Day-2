# MiniShop product plan

**Decision** Pending review; do not start implementation until all three teammates approve.  
**Approvers and time** A: Marian  B: Bassant  C: Salma  Date/time: ___  
**Client problem** Shoppers cannot apply a coupon or reliably keep a valid cart when a coupon or stock check is rejected.  
**How the shopper benefits** They see the server-calculated subtotal, savings, and total; rejected changes preserve their last valid cart; valid cart and coupon state survive reload.  
**Out of scope** Login, payments, product-data changes, new runtime dependencies, and public deployment.  
**Question for the next usability session** Is it clear when SAVE10 is valid but earns zero savings because the subtotal is below 2500 cents?

| Priority and issue | Owner and reviewer | Observable behavior | Files or functions | Dependency | First failing check |
| --- | --- | --- | --- | --- | --- |
| 1 / A — Apply (create issue after approval) | Marian / Bassant | Applying trimmed, case-insensitive SAVE10 at 2700 cents shows subtotal 2700, savings 270, total 2430, and normalized code `SAVE10`. Below 2500 cents, keep the code, show zero savings and explain the threshold. | `../quote.js` `quote`; `../server.js` `/api/quote`; `../public/index.html`; `../public/app.js` apply action and totals UI; `../day2/coupon.test.js` | Agree and sign the shared request/response contract before parallel implementation. | `node --test shop.test.js extra.test.js day2/coupon.test.js` — coupon/API acceptance checks are expected to fail before implementation; preserve the Day 1 checks. |
| 2 / B — Protect (create issue after approval) | Bassant / Salma | Invalid, expired, or unknown coupon and over-stock changes show a useful error and leave the last valid cart, code, total, and saved state unchanged. | `../public/app.js` `change`, `update`; `../server.js` error response; `../e2e/protect.spec.js` (write after approval) | Agreed API contract; only commit client state after a successful server response. | Browser acceptance: apply SAVE10, submit a rejected code, then attempt a third notebook; verify each rejection preserves the valid cart, code, and total. |
| 3 / C — Restore (create issue after approval) | Salma / Marian | Reload revalidates and restores the saved cart and code; cart changes recalculate the threshold; Remove clears the code; an empty cart clears the code and persists empty state. | `../public/app.js` `start` and persistence/restore helpers; `../e2e/restore.spec.js` (write after approval) | Agreed API contract and persistence helper interface; restore must obtain totals from the server, not trust stored totals. | Browser acceptance: apply SAVE10, reload, remove the pen (total 2400, zero savings), add it back (discount returns), remove the code, and empty the cart. |

## Shared interface

- **Existing request and response that must keep working:** `POST /api/quote` with the Day 1 array of cart rows continues to return `{ totalCents }`. Preserve `../shop.test.js` and `../extra.test.js`.
- **New request, success fields and error behavior:** `POST /api/quote` accepts `{ items: <same array>, code?: <text> }`; success returns `subtotalCents`, `discountCents`, `totalCents`, and normalized `code`. Invalid requests return HTTP 400 with a useful error. Blank/whitespace removes the code; reject non-text, unknown, expired, or multiple codes.
- **Who owns the clock, price and stock:** The server. Use the issue's fixed classroom date, 2027-01-15 UTC. SAVE10 expires at 2027-02-01 UTC and OLD10 at 2027-01-01 UTC; the expiry instant is expired. Never accept a client-supplied date, price, discount, or total; retain server catalog pricing and stock checks.
- **Labels and shared functions agreed before branching:** Show **Apply** and **Remove** controls and subtotal, savings, and total. Proposed sole-editor boundaries: Marian owns `quote(items)`, the `/api/quote` dispatch, coupon UI markup, and the apply-code action; Bassant owns client `change()` and `update(next, code)` and the success/rejection state boundary; Salma owns `start()` and persistence/restore helpers. Marian's apply action calls the agreed `update` interface; Bassant calls Salma's agreed persistence helper only after success. Do not edit another owner's function without agreement and review.
- **Saving and total for 2499, 2500 and 2505 cents:** With SAVE10: 2499 → savings 0, total 2499; 2500 → savings 250, total 2250; 2505 → savings 251, total 2254. Calculate 10% in integer cents and round once, half up. Keep SAVE10 and explain zero savings below threshold.
- **How to stop and undo an unwanted edit safely:** Stop implementation until the plan is approved. Work in separate branches/PRs; do not discard teammate work. Coordinate with the change owner and revert only the specific change through a reviewed commit/PR.

## Risks

- Coupon threshold, half-up rounding, and fixed UTC expiry boundary must match the issue exactly; do not use the browser clock.
- A rejected change or refresh must not replace the last valid UI or persisted state. Treat stored cart/code as input to revalidate, never as authoritative totals.
- Function ownership within the shared `public/app.js` file must be honored to avoid conflicting edits. Agree on helper signatures before branching.
- The policy for a saved cart that becomes invalid because stock changed before reload needs team agreement; never show it as a successfully quoted cart.

## Human review

Copilot suggested Marian own the coupon calculation/API contract, Bassant own transactional client updates, and Salma own persistence/restore, with sole ownership of shared functions to reduce merge conflicts. The team has not yet changed or approved that suggestion; record agreed changes and reasons here. Revisit the plan if owners disagree about function boundaries or the behavior when saved cart contents are no longer valid at reload.

## Evidence

- **Which issue did the tool actually read?** MS-42, “Apply a discount to the MiniShop cart” in `issue.md`.
- **Which browser steps did the tool actually perform?** None; this plan was prepared from file reads only.
- **Which steps were manual or unavailable?** No tests or browser checks have been run. After implementation, run `node --test shop.test.js extra.test.js day2/coupon.test.js` from the repository root. The Day 1 checks must pass; the Day 2 acceptance checks should pass after implementation. Run the approved Playwright baseline and the Apply, Protect, and Restore browser specs from `e2e` after those specs are written. Have teammates manually review and verify each slice before approval.

Mark the decision approved only once everyone agrees. Approval covers the written plan. Request peer review for each merge.
