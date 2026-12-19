---
name: commit-pr
description: Review, commit and push the current feature branch, then open a pull request into develop that follows the repo's PR template. Runs /code-review and /security-review first and stops if either finds a problem. Refuses to run on main or develop.
disable-model-invocation: true
argument-hint: "[optional PR title or notes]"
---

# Commit and open a PR

Take the work on the current branch to a ready-for-review PR against `develop`.
Follow the steps **in order**. If a step says **stop**, end the run right there:
don't commit, push or open a PR, and tell the user why you stopped.

User notes for this run (may be empty): $ARGUMENTS

## 1. Branch guard

Run `git branch --show-current`.

- If the result is `main` or `develop`, or empty (detached HEAD): **stop**. Say
  that `/commit-pr` only runs on a feature branch (for example `feature/xxx`,
  `fix/xxx` or `chore/xxx`) and change nothing.
- Run `git fetch origin develop`, then check for work: `git status --short` and
  `git rev-list --count origin/develop..HEAD`. If there are no uncommitted
  changes and no commits ahead of `origin/develop`: **stop**, saying there is
  nothing to commit or open a PR for.

## 2. Code review

Use the Skill tool to run the `code-review` skill on the current changes:
uncommitted changes plus commits not yet in `origin/develop`.

## 3. Security review

Use the Skill tool to run the `security-review` skill on the same changes.

## 4. Review gate

If **either** review reports any finding: list every finding (file, line,
summary) and **stop**. Tell the user to fix them and run `/commit-pr` again. Do
not fix them yourself in this run.

## 5. Build and lint

Run `npm run build` and `npm run lint`. If either fails: show the errors and
**stop**.

## 6. Commit

Skip this step if there are no uncommitted changes.

- Stage the changes, but never stage secrets or local-only files:
  `.env*`, `.claude/settings.local.json`, credential or key files. If one shows
  up in `git status`, leave it unstaged and mention it.
- Pick the **type** that matches the template's "Type of Change" list:
  `Feature`, `Fix` (bug fix), `Refactor`, `UI/Style`, `Chore` or `Docs`.
- Commit message format, matching the repo history:

  ```
  <Type>: <short summary>

  - <what changed and why>
  - <...>

  Co-Authored-By: <attribution line from the current session's instructions>
  ```

## 7. Push

Run `git push -u origin <branch>`.

## 8. Pull request

- If an open PR already exists for this branch
  (`gh pr list --head <branch> --state open --json url`): report its URL and
  finish. The push already updated it.
- Otherwise read `.github/pull_request_template.md` and fill in **every**
  section, replacing the HTML comments:
  - **Summary**: 1–2 sentences.
  - **Type of Change**: tick (`[x]`) the one matching box, leave the others.
  - **What Changed**: concrete bullets naming files or areas.
  - **TS / Tanstack / ShadCn Notes**: what was applied or learned, or "N/A".
  - **Self Review Checklist**: tick only what is actually true. Untick
    anything you didn't check and say why.
  - **Screenshots**: describe what was checked in the UI, or "N/A".
  - **Anything I'm Unsure About**: real open questions and known issues, or
    "Nothing".
  - End the body with the PR attribution line from the current session's
    instructions, if there is one.
- Create the PR (title in the same `<Type>: <summary>` form; use the user's
  title from the notes above if they gave one):

  ```bash
  gh pr create --base develop --head <branch> --title "<Type>: <summary>" --body-file - <<'EOF'
  <filled-in template>
  EOF
  ```

  Never pass `--draft`, and never merge the PR.

## 9. Report

Tell the user:
- the PR URL
- a one-line result for each review, build and lint
- anything left unstaged on purpose
