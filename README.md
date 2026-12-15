# Tests that tell the truth

The example from the Beyond Code Dojo free session, by [Pakufi](https://pakufi.agency) and [EkoHacks](https://ekohacks.com).

A small login gets a new feature. After three failed attempts, the account locks. We build it together in the session, with the test first. Afterwards, run it yourself.

To try the login without installing anything, [open it in your browser](https://tests-that-tell-the-truth.netlify.app). To run the tests and change the code, follow the steps below.

## Before you start

You need Node 20 or later and a terminal that runs shell scripts. On Windows, use Git Bash or WSL. There is nothing to install.

The right password is `"correct horse battery staple"`. Keep the quotes.

## Walk through it

Each `./step` puts the code at one point of the example and forgets the failed logins. It replaces `src/` and `test/`, so commit your own changes first.

| Run | What you have | `npm test` |
|---|---|---|
| `./step 0` | The app with no lock | 3 pass |
| `./step 1a` | A test for the lock, written first, with a mock | 3 pass, 1 fails |
| `./step 1` | Code that makes it pass | 4 pass |
| `./step 2` | The same test, running the real store | 5 pass, 1 fails |
| `./step 3` | The fix | 6 pass |

At step 1, use the app as a user would. Log in four times with a wrong password, then once with the right one.

```
./login alice wrong
./login alice "correct horse battery staple"
```

Is that what you expected? If it is not, compare `mockAttempts` in `test/app.mocks.test.js` with `failuresFor` in `src/attempt_store.js`.

## Try the next feature yourself

A successful login should clear the failed attempts. Start from `./step 3` and write the test first, in `test/app.test.js`, with `AttemptStore.createNull()`.

If you work with Claude Code, open it in this folder and ask for that feature. The rules in `CLAUDE.md` and `.claude/skills/` make it take one small step and stop, so you run the test, read the change and commit. Those rules are yours to copy into your own projects.

## The handover

- [The exercise we did together](handover/1-the-exercise.pdf)
- [Your daily practice](handover/2-your-daily-practice.pdf)

## Read more

This way of testing is [Testing Without Mocks](https://www.jamesshore.com/v2/projects/nullables/testing-without-mocks) by James Shore. The command line wrapper here follows his example, and its licence is in `LICENSE-james-shore.txt`.

## Practise with us

[Beyond Code Dojo](https://ekohacks.com/beyond-code-dojo) runs online for four weeks from 11 January 2027.
