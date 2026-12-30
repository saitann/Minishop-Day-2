# Write one reusable skill
Use .github/copilot-instructions.md for ongoing product constraints. Write one short rule per teammate. Check existing guidance for conflicts. The supplied test tooling is already approved. Do not add runtime dependencies.

Create .github/skills/verify-cart/SKILL.md with a name and description at the top. Finish the steps yourself. Replace the brackets below.

```markdown
---
name: verify-cart
description: [When should Copilot use this workflow?]
---

1. Identify [which issue, owner, allowed files and approval evidence?].
2. Stop when [which decisions belong to people?].
3. Make [how much of an approved change?].
4. Check [which result, including a boundary?].
5. Report [what evidence and remaining risk?].
```

Invoke /verify-cart when offered or attach the file. Try it on more than one slice. Record how the workflow influenced an edit. Compare the actual outcome with the agent’s description.

## Read-only review prompt

Read [issue and diff]. Find the assertion that protects [shopper outcome]. Explain one missing input and its expected state. Make no edits or tool changes.
