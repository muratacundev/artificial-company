# From the first conversation to a working version

Start with the user's example. Reuse answers in the private `PROJECT_DECISIONS.md` and `HANDOFF.md`. Make routine technical choices independently. Ask about one decision at a time.

## Define the first workflow

> Who will use this project? Can you describe one task they find difficult today?

If you already know the answer, choose a question that affects the first version. Skip questions whose answers can wait.

| Missing decision | Example question |
| --- | --- |
| Outcome | What should you be able to do from start to finish in the first version? |
| Environment | Where and on which device will you try it? |
| Behavior | In a concrete example, what do you enter and what should you see? |
| Boundaries | Who can see or change the information? What should persist when you reopen the app? |
| Scope | What can wait until after the first trial? |

Once the user, action and expected result are clear and no blocking decisions remain, summarize the scope in one example and build it. Keep proposals separate from approved decisions. If two requirements conflict, explain their effects on the same example and recommend a choice.

## Implement the decision

- Keep each rule under one heading in the private decision file. Record scope, rationale, date and source. When a rule changes, describe the previous behavior briefly. Keep open questions separate and remove each one when resolved.
- Complete one end-to-end workflow. Test the expected result and a relevant failure case with sample data. Replace the starter introduction in the project README with the project's purpose, dependencies, launch instructions and verification steps. Preserve user content.
- For a web app, start it locally, check that the correct version responds and open it in a browser. Launch a desktop app directly. For a command-line tool or library, run a working example. Keep necessary processes running and limit access to the local machine.

## Try it together

Tell the user where to go, what to do and what to expect. If you could not open the project, say so and share a verified command or URL if available. Record the version tested, evidence and next step in the handoff.

> What would you like to add, change or remove?

For example, if the user wants to archive notes instead of deleting them, clarify what should happen to existing notes if needed. Update the decision, implement the change and verify that the notes are preserved and the old action is gone. Reopen the updated version.

Prepare the [push summary](push.md) when the user is satisfied or requests a push. Avoid asking for push approval after every trial.
