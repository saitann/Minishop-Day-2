# One team, one working branch

Use a private training repository that your instructor has approved. A designated person sets up the shared mvp branch. Each person works in a separate clone. Replace the sample branch and file names with your own. Check the current branch using `git branch --show-current`. Keep the main branch untouched during this lab.

## 1. Agree before branching

A team member saves the reviewed day2/plan.md, .github/copilot-instructions.md and .github/skills/verify-cart/SKILL.md on mvp. Everyone contributes and checks the same text. Inspect `git status --short`, stage only the agreed files, review `git diff --cached`, commit and push the shared preparation to the approved training repo.

## 2. Create one branch per person

```sh
git switch mvp
git pull --ff-only origin mvp
git switch -c slice/apply
```

B uses slice/protect and C uses slice/restore. Agree which functions belong to whom. A supplies the quote contract, Apply control and totals. B owns rejection behavior. C owns saving, clearing and restoring. While A works, B and C can write their tests and independent helpers. Coordinate changes to public/app.js and quote.js. If you introduce a new browser script, the server must explicitly serve it.

## 3. Submit only the intended files

Run the checks on your branch. Inspect `git status --short` and `git diff`. Review untracked files separately. In VS Code stage only your own relevant files. Check `git diff --cached`. The example below is for A.

```sh
git commit -m "Apply SAVE10 and show the confirmed quote"
git push -u origin slice/apply
```

On GitHub open a pull request. Choose base mvp and your own branch as compare. Link the issue, document what passed, identify any known pending criteria and request the designated review. C reviews A, A reviews B and B reviews C. Never approve your own work.

## 4. Integrate in order

After A merges, B and C save their own work on their branches. From each clean feature branch run `git fetch origin` then `git merge origin/mvp`. If Git reports a conflict, inspect both versions with the other owner, preserve both approved behaviors, stage the resolution, complete the merge and rerun the tests. If unsure, stop and ask. Never force-push or discard a teammate’s work. Push the updated branch for review. C repeats after B merges.

Accept a slice only if its own criteria and Day 1 checks pass. Attribute other pending failures to specific later issues. Obey required checks. Do not disable protections to merge. On the combined mvp revision, all agreed tests must pass before a ready decision.

## 5. If GitHub is unavailable

Use one local team repository. Starting from a clean copy, initialize Git on mvp once with `git init -b mvp`, review the file list, stage approved starter files and commit. After approving the plan, commit the preparation. Create three local feature branches. Work one at a time or use separate Git worktrees. Review each local diff against mvp, for example `git diff mvp...slice/apply`. Save a signed review note. On clean mvp, merge the accepted branch with `git merge --no-ff slice/apply`. Sync other feature branches with `git merge mvp`. Repeat for B then C. Label the reviews as local and report the missing GitHub actions.
