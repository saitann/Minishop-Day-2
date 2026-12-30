# Browser checks

Run the app first. The tests use the local address in playwright.config.js. Student and solution copies expect port 3000. The instructor demo copy expects 3001. Do not point a student check at the completed instructor preview.

Open a second terminal **in this e2e folder** and run the following once on each workstation. The package version is fixed in the lockfile. The app itself has no npm dependencies.

```sh
npm ci
npx playwright install chromium
npx playwright test baseline.spec.js
```

If the approved machine already has Chrome or Edge, the installation of Chromium can be skipped by selecting that browser. In PowerShell, after npm ci, set one variable in the same terminal before running tests.

```powershell
$env:SHOP_BROWSER = 'chrome'
npx playwright test baseline.spec.js
```

For Edge, set the value to `msedge`. On macOS or Linux use `SHOP_BROWSER=chrome npx playwright test`. Run `npx playwright test --list` to list available cases. Run `npx playwright test` for all specs. Add `--headed` to watch the browser. Keep raw traces and browser data out of submissions.

## Before generating tests

The baseline checks a Day 1 rule. It should pass on the starter and on the final product. Students create apply.spec.js, protect.spec.js and restore.spec.js only after approval. Keep each file self-contained or agree on shared helpers and an owner.

Ask for JavaScript using `require('@playwright/test')`. Start each test with `await page.goto('/')`. Use exact accessible names for Add Pen and Add Pen tray. Wait for the new price or warning before asserting on the cart. Prefer retrying assertions over fixed sleeps. Do not change values merely to get a pass. Use the same page for reload behavior.

[CLI commands](https://playwright.dev/docs/test-cli) and [assertions](https://playwright.dev/docs/test-assertions).
