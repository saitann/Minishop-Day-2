# MS-42   Apply a discount to the MiniShop cart

As a shopper, I want to see a discount before I place an order.

## Rules
- Support one optional coupon. Trim spaces and compare codes without regard to case.
- SAVE10 gives 10 percent off at or above 2500 cents. Round the discount once to the nearest cent, half up. Subtract it from the subtotal.
- At a lower subtotal, keep SAVE10 and show zero savings. Show why. Recalculate when the cart changes.
- Blank means remove the code. OLD10 is expired. Reject it, unknown codes, multiple codes and non-text codes. A rejected change must leave the last valid cart, code and total on screen.
- Use a fixed classroom date of 2027-01-15 UTC. SAVE10 expires at the start of 2027-02-01 UTC. OLD10 expired at the start of 2027-01-01 UTC. Treat the expiry instant as expired. The server owns the clock.
- Keep prices and stock checks on the server. Never use a submitted price, discount, date or total.
- Show the subtotal, savings and final total. Support Apply and Remove. Restore the valid cart and code after refresh. Clear the code when the cart becomes empty.

## Contract
Keep the Day 1 array request working at POST /api/quote. Add an object request with items (the same array) and optional code. Return subtotalCents, discountCents, totalCents and the normalized code on a successful object request. Report invalid requests with HTTP 400 and a useful error. Do not change the product data.

## Evidence
Two notebooks and a pen cost 2700 cents. SAVE10 saves 270, leaving 2430. A third notebook must still fail. Remove the pen and the total should be 2400. Put the pen back and the discount should return. Check that a rejected coupon leaves SAVE10 in effect.

Do not add login, payments, new runtime dependencies or a public deployment.

## Team delivery
Three teammates own Apply, Protect and Restore. Write one issue for each complete shopper outcome. Agree on testable criteria and sign the plan before new code. Preserve all existing checks. The separate e2e test project is approved for this exercise. Keep the local teaching case within approved training workspaces.
