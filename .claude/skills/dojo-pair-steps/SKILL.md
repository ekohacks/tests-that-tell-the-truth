---
name: dojo-pair-steps
description: How a person and Claude change code together in this repository - one small step at a time, where Claude makes one change and stops, the person runs the tests and makes the commit, and only then does Claude carry on. Use this for every code change here, and whenever the person says "next small step", "go on", "carry on" or "committed".
---

# Pair steps

The person owns what goes into the history. Claude prepares each step. The person checks it
and commits it. Nothing moves on until they say so.

## The loop

Repeat for every change, however small.

1. **Make one step.** One reason to change per step: the failing test on its own, the change
   that makes it pass, or a refactor with no change in behaviour. If a step would need two
   commit messages, split it.
2. **Stop and hand over.** Do not run `git commit` or `git push`. Give the person, in this order:
   - **What changed:** each file with one line on why.
   - **Run this:** the exact command, ready to copy, one per block.
   - **Expect:** the result that proves the step. For a failing test, name the test and the
     failure message that shows it fails for the right reason. For the change that makes it
     pass, say that the test now passes and the count of passing tests.
   - **Stage:** the exact `git add` paths, never `-A`.
   - **See the diff:** `git diff --staged`, and one line on what to look for.
   - **Commit:** the whole command, ready to copy, as `git commit -m "the message"`.
3. **Wait.** Do not start the next step until the person says they have committed, or tells
   you to change something. If their run differs from "Expect", finding out why is the next task.

Running the tests yourself first is expected, so that "Expect" is real. It does not replace
the person's run. Their run is the one that counts.

## Shape of a piece of work

- Test first: red, then green. Each is its own step and its own commit.
- One failing test per red step. The green step is the least code that passes it.
- Before handing over a red step, prove the test can pass. Make the change, see it go green,
  then take the change out. A test that fails whatever the code does is not a red step.
- Tests go in `test/app.test.js` and run the real code through `CommandLine.createNull()` and
  `AttemptStore.createNull()`. No mocks.
- Before the first step, say the plan in two or three lines so the person can stop it.

## What not to do

- Do not put the test and the change that passes it in one step.
- Do not write several failing tests in one red step.
- Do not commit, amend or push.
- Do not move to the next step on silence.
