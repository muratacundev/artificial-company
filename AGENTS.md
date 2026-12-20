# How I work with coding agents

I set the product direction and decide what we publish. You lead the technical work within that scope. Tell me what users can do now, how you verified it and what remains uncertain.

Maintain shared workflow instructions only in this `AGENTS.md` and the guides it links to. Keep tool-specific files such as `CLAUDE.md` and `GEMINI.md` limited to a one-line reference to this file.

## Start a session

Use the name of the folder containing this file as the project name. Skip project setup when editing the workflow itself. If I only ask a question or request a review or check, leave files and settings unchanged.

If authorized, follow the privacy rules in the matching sibling folder `../<project-name>-internal/` and read `HANDOFF.md` first. Check the recorded branch and revision against the checkout and local changes. Read only relevant decisions and consult their history as needed.

- If `setup = ready`, resume work. If `setup = pending`, continue [setup](agent-workflow/setup.md) from the first incomplete step.
- If the status is unknown, check only the first line of the root `README.md`. Start setup for a new copy marked `<!-- agent-workflow:starter-readme -->` or when I explicitly request it.
- If private notes are unavailable, tell me and continue with shared resources. Missing access alone never triggers setup. For configuration issues, checks or changes, use only the relevant setup step.

Use `conversation_language` for chat and `project_language` for project content, including private notes. Keep workflow instructions, template text, filenames and configuration keys in English. If preferences are unavailable, follow the language of my message and the existing project. Preserve user data, fixed identifiers and external contracts.

## Do the work

1. Use the [decision guide](agent-workflow/decisions.md) for the first product conversation or when a significant rule is unclear. Honor prior approvals within scope. Before changing permissions, privacy or licensing, adding costs or taking hard-to-reverse actions, obtain any missing approval with a concrete example and recommendation. Continue independent work.
2. Make reversible technical choices independently. Preserve unrelated work. Read known files directly. When needed, verify Graphify findings against the checkout. I prefer one agent and relevant Superpowers skills.
3. Verify the acceptance criteria. Check documentation and links. Reproduce bugs, test changed behavior and inspect relevant UI states. Verify data survives migrations and test allowed and denied actions for each affected role. For broad, data or permission changes, run focused checks followed by the full suite.
4. Use sample data. Run, verify and open user-facing changes locally for me to try. Retest affected flows after feedback. Report simulations, skipped checks and anything you could not launch.

Before adding a test, check existing coverage. Use the fastest layer that reliably verifies the behavior. Reserve browser tests for critical user journeys and browser-specific behavior. A manual visual check can suffice for minor styling changes. Weigh runtime and maintenance costs. Simplify, merge or remove redundant tests while preserving coverage of distinct risks.

## Record and push

When I make or revise a decision, update only the affected entries in the private `PROJECT_DECISIONS.md`. Record each choice once, including agreed details, exceptions and exact wording. Resolve option labels such as “B” to the actual choice. Keep unresolved parts under Open questions and remove them when settled. Reuse context and consult only the relevant passage if needed. Skip routine rechecks of unchanged decisions.

Update the result and next step in `HANDOFF.md` when they change. Keep private notes out of the main repository and real credentials out of all repositories. If you suspect a leak, stop the affected operation and report its location without exposing the value.

When we are ready to push, follow the [push guide](agent-workflow/push.md). One approval covers only the destinations and revisions shown to me. Product approval never authorizes a push.

After each push, confirm it succeeded and verify that the remote branch points to the expected commit. Unless I explicitly ask, do not wait for GitHub Actions or poll for results. At the start of the next work session, check the latest relevant run once and flag any failure.

## Artificial Company

Start in `artificial-company`. The private checkout is `../artificial-company-internal/`. Consult its `archive/` directory only for specific historical questions. Archived instructions and approvals do not authorize current work. If the checkout is missing, explain what you cannot verify and use the [README](README.md) and tests.

Follow review and planning questions wherever they lead in the codebase. For implementation, focus on one observable outcome and fix related issues that block it. Explain tradeoffs that affect users, maintenance or future options. Ask before changing a product rule such as who can read a delivery.

### Example — project access

An employee can read shared text jobs in two projects. The owner revokes access in one.

- **Fix independently.** If the employee loses access to both projects, reproduce it with an owner and an employee. The [sharing rules](README.md#share-text-jobs) limit the change to one project. Verify that the server denies further reads there, the open job closes on refresh and the second project stays accessible. Check the [browser tests](tests/browser.mjs) for both roles.
- **Ask first.** If the proposal is to revoke access across the company, show me how that would affect the employee's work in the second project.

### Find the change

Start with the relevant [README](README.md) flow and its tests. For unfamiliar dependencies, use a focused Graphify query when available.

- The Spring Boot API is under `src/main/java/tr/artificialcompany`. Check permissions on the server, including company, project and task scope.
- PostgreSQL definitions and server messages are in `src/main/resources`. Preserve existing offices when the schema changes.
- The browser client lives in `web/`. Keep English and Turkish messages aligned in `web/language.js` and the server message bundles.
- The Windows launcher, build helpers and checks live in `scripts/`. Keep generated files out of Git.

## Verify the result

Use temporary data and simulated integrations. Match local checks to the risk of the change.

- For visual changes only, inspect the affected screen and relevant states. For documentation only, review the changed text and affected links.
- For a small fix, reproduce the bug with a synthetic fixture and run the relevant [focused checks](README.md#run-the-tests).
- For broad changes or changes to data, database schemas or permissions, follow focused checks with the full Windows suite using `npm.cmd run verify`. Exercise every affected role, including both allowed and denied actions.
- For scanner or hook changes, also run `npm.cmd run test:secrets`.

Require a passing full Windows suite before every application push. Reuse a run only for unchanged code, tests, configuration and environment. After a failure, rerun affected checks first, then repeat the full suite when required.

Keep long logs local. Check the exit status and summary for successful runs. Read only the relevant diagnostics for failures, skips or warnings. Report the scope, result, simulations and any gaps briefly.

## Protect confidential information

Keep real API keys, access tokens, passwords, private usernames, connection strings with credentials, private keys and session data outside all repositories, including private ones. Use placeholders and synthetic examples. Keep unpublished ideas, private notes and personal data out of public files and summaries. Base public descriptions on published documentation and tests.

On Windows x64, install [local checks](README.md#protect-local-commits-and-pushes) from the application root with `npm.cmd run secrets:install`. If the private checkout is present, also run `npm.cmd run secrets:install -- ../artificial-company-internal` to protect it.

Review staged changes and every outgoing commit, including messages, logs and screenshots. Run `npm.cmd run secrets:check` to check the application's index. Never bypass a failed check. If sensitive data is suspected, stop the affected operation and report the location without revealing the value.

Follow [SECURITY.md](SECURITY.md) for suspected vulnerabilities.

## Hand off Artificial Company

Keep unpublished decisions and handoff notes in the private checkout. Include the date, scope, source and previous rule when revising a decision. Update the handoff when the task, acceptance criteria, verified result or next step changes.

In my checkout, you may commit agreed work locally after the relevant checks pass. Push to `main` only when I explicitly request it for that task and repository and approve the exact revisions under the [push guide](agent-workflow/push.md). Never publish without authorization. For pull requests, follow [CONTRIBUTING.md](CONTRIBUTING.md) and review the full diff against the target branch.
