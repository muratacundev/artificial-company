# Push to GitHub

## 1. Verify the candidate revisions

- Review `git status --short`, `git diff` and `git diff --cached` in each repository. Inspect new files separately. Leave unrelated files and pre-existing staged changes out of the push unless explicitly included.
- Verify the actual fetch and push destinations, branch, remote revision, visibility and write permission for each target. The private repository must be `PRIVATE`. Stop if both repositories point to the same destination or an address is unexpected. For a connection issue, check only the relevant [setup step](setup.md).
- Use a passing full test run for the main project. Rerun it if the code, tests, configuration or environment changed. Verify private documents, links and confidentiality. Ensure the tests cover the exact content to be pushed. If a required check is missing, mark that repository as blocked.
- Select files individually. Run secret checks before creating local commits for the agreed work. Inspect every outgoing commit, message, file and screenshot. Review the full outgoing history on the first push. Never bypass a failed check.
- Keep the full candidate commit ID and current remote branch ID in the session for comparison. Note when a branch is new. Avoid recording a commit's own ID in the handoff included in that commit.

## 2. Ask for one approval

Use the conversation language. Show one row per repository and derive the file list from the actual diff. Explain any automatic deployment the push will trigger. Keep private notes out of the summary. Exclude unchanged or blocked repositories and explain why. Skip the approval request if there is nothing to push.

| Owner, repository and branch | Current revision to candidate | Files and impact | Checks |
| --- | --- | --- | --- |
| Main repository | Short commit IDs | Filenames and user-visible changes | Results, simulations and gaps |
| Private repository | Short commit IDs | Filenames and record types | Document and privacy checks |

> Do you approve pushing only the listed revisions to the GitHub destinations shown above?

An explicit yes to this question is sufficient. If the user approves only one repository, push only that one. Feature approval, silence, a handoff note or a request for changes cannot authorize a push. Across sessions, reuse approval only when you can verify the complete list and the user's explicit approval of it.

## 3. Push and verify

1. Immediately before each push, compare the destination, branch, visibility, remote revision and candidate commit with the approved list. If the scope changed, present the updated list and obtain approval for the affected target. Never add files or commits after approval.
2. Push only the approved commit to the specified branch. Never force a push, bypass branch protection, include extra branches or tags, publish a release, start a separate deployment or change visibility.
3. Compare `git ls-remote <remote> refs/heads/<branch>` with the full candidate ID for each destination. If the connection drops, check the remote before retrying. Skip a repeat push when the remote already matches.
4. Report each repository's result separately. Preserve successful pushes if another fails. Explain the pending operation and blocker. Leave any subsequent handoff update for the next approved push.
