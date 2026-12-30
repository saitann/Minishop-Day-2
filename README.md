# MiniShop for AI Product Management
## Work in a team of three

Start with the completed Day 1 catalog and cart. Open only this MiniShop directory in VS Code. The client wants one discount, described in [the local brief](day2/issue.md). Read the lab handout and complete the team worksheet outside this directory. The root plan.md and spec.md describe Day 1 only. Save new decisions under day2.

1. Use Node.js 22 or later, Git, VS Code, an approved GitHub account and Chrome or Edge. Use one private class repository, with one clone per person. Ask your instructor for the class URL. If it is unavailable, use the local Git procedure in day2/team-git.md.
2. Run `node server.js` here, then open http://127.0.0.1:3000. In another terminal run `node --test shop.test.js extra.test.js` for nine passing checks. Add `day2/coupon.test.js` to the same command for six expected failures. Keep the tests unchanged.
3. Follow [browser setup](e2e/README.md) and [issue and browser connections](day2/README.md). Run the supplied baseline browser test. Write the three issues and one shared skill. Stop for team approval before writing code or additional tests.
4. Use [the team Git steps](day2/team-git.md) and the shared plan. Run `node --test` at the root and `npx playwright test` inside e2e. Restart the server with Ctrl+C and `node server.js` after server changes or a branch switch.
5. Each person opens one pull request into mvp. The team checks the merged revision before recommending a client demo. Stop the server and close the isolated browser after the exercise.

The app has no runtime package dependencies. The approved Playwright tooling lives only in e2e. No public deployment, customer data, real payments or private API keys are needed.
