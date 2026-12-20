# Project setup and connection checks

The [main guide](../AGENTS.md) explains when to use this file. Start with the scope of the user's request.

| Situation | Action |
| --- | --- |
| Check only | Inspect settings and report gaps. Leave files, connections and setup status unchanged. |
| Change one setting | Verify its current value, apply only the requested change and check the result. Preserve the original setup date. |
| New project | Start with language preferences. An explicit setup request also works when the user has kept an existing README. |
| Interrupted setup | If `setup = pending`, reuse the choices and next step in the private handoff. Skip completed steps. |
| Completed setup | `setup = ready` takes precedence over a leftover README marker. Check only the unfinished step. |

## 1. Choose two languages

Show the name of the folder containing the root `AGENTS.md`. Do not start setup in the workflow repository, the outer archive folder or an unrelated project. Use the folder name without asking for it again.

Ask for missing preferences together in the language of the user's message. You can open with this question.

> I'm setting up “notebook”. Which language should we use for chat? Which language should the project use for its interface, code, private notes, documentation and GitHub messages?

Once the choices are clear, check GitHub. Keep the preferences in the conversation until you have verified where the private notes belong. Reuse answers from the conversation or handoff.

## 2. Verify both destinations

The main project and its sibling `<project-name>-internal` must have separate Git roots. Check resolved paths, current branches, local changes and remotes. Keep private files outside the application and any unrelated repository. A matching name does not establish permission.

Check each repository through the authorized GitHub connection, the GitHub interface or GitHub CLI. If several destinations match, ask only for the missing account or organization. Replace `OWNER/REPO` with the intended destination.

```sh
gh repo view OWNER/REPO --json nameWithOwner,visibility,viewerPermission,defaultBranchRef,isEmpty
```

- The user chooses the main repository's visibility. The private repository must have `PRIVATE` visibility. GitHub's `INTERNAL` setting is insufficient. Review individual and team access where authorized.
- If a repository is missing from the results, it may be inaccessible. Report all gaps together. Ask the user to grant access or create the missing repository. If work already exists locally, recommend creating an empty remote. Never request a key, password or token.
- Repeat the missing check when the user is ready. Pause only the operation that needs access. Never change destinations, visibility or permissions on your own or push just to test connectivity.
- If the user chooses local-only work, defer remote setup and record that choice in the private handoff. Verify the destinations before a future push.

## 3. Prepare the local copies

| Situation | Action |
| --- | --- |
| New, empty destination | Create the missing folder. If it has no Git root, use `git init -b main` or the selected branch. Preserve existing branches. |
| Remote has history | Clone into an empty directory. If the local folder contains work, compare it with a separate checkout. Report conflicts and preserve user files. |
| Missing remote | If the correct destination is absent under all names, use `git remote add origin <verified-url>`. |
| Divergent history, old template remote or unexpected destination | Report the difference. Do not reset history, force a merge or silently replace a remote. |

Check `git rev-parse --show-toplevel` and `git status --short --branch` in both directories. Review Git identity settings, ignore rules, secret scanning and any Git hooks. Report missing safeguards.

For GitHub, inspect `git remote get-url --all origin` and `git remote get-url --push --all origin` using the actual remote name. Compare the host, owner and repository. Keep raw URLs out of reports. Stop the transfer if both repositories point to the same destination or any push URL is unexpected. Test read access to the verified destination with `git ls-remote origin HEAD`. An empty repository may return no output. Check the exit code and verify write permission separately.

## 4. Create the private notes

Use the [blank templates](templates/) to create only missing files in the verified private directory. Remove the final `.template` suffix and replace `{{PROJECT}}` in each new copy with the actual root folder name. Preserve existing records. Never put real project information into the blank templates.

- In `AGENTS.md`, verify the relative path to the main guide. Avoid loading either guide twice.
- In `HANDOFF.md`, fill in `conversation_language` and `project_language`. If setup is incomplete, keep `setup = pending` and record the next step.
- Read existing decisions in `PROJECT_DECISIONS.md`. Never invent decisions before the first conversation.

Keep the workflow itself in English, including its guides, filenames, blank templates and instructions. Use the chosen project language for project-specific content, including entries in the private notes. Preserve technical keys, status values, links, the README marker, template placeholders and the `@AGENTS.md` and `@./AGENTS.md` imports. Confirm the scope before translating or renaming existing project content in bulk.

## 5. Verify completion

Check the location, destination, visibility, access and files for both repositories. Summarize changes, missing items and anything you could not verify. Stop here for checks or single-setting changes.

Once the agreed setup requirements are met, complete these steps in order.

1. Verify both language preferences in the private `HANDOFF.md`. Set `setup_verified_on` to the actual date in `YYYY-MM-DD` format, set `setup = ready` and record the next step.
2. Read the saved file again. Only after verifying it, remove the first line of the project copy of `README.md` if it exactly matches `<!-- agent-workflow:starter-readme -->`. Preserve the user's content and the original workflow repository.
3. For a new project, start the [first product conversation](decisions.md) in the same session. For an existing project, resume the open task.
