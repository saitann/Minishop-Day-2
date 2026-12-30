# Implementation plan

1. Read products.js and shop.test.js. Reproduce the quantity bug.
2. Update quote.js to validate input and compute totals with integer cents. Keep the API shape.
3. In public/app.js filter and sort a copy of the catalog. Build a candidate cart and ask the server to check it.
4. Render and save only valid updates. Recheck saved items when the page loads.
5. Run existing tests and extra.test.js. Try a third notebook, refresh, remove and search. Review the diff.
