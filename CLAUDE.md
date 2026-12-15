# How we work in this folder

- Use the `dojo-pair-steps` skill in `.claude/skills/` for every code change here. It replaces any other pair steps skill, and nothing is written to a journal.
- One small step at a time. When asked for a change, write one failing test in `test/app.test.js`, hand over and stop.
- Tests run the real code through `CommandLine.createNull()` and `AttemptStore.createNull()`. No mocks.
- Change nothing in `src/` until the person has run the tests, committed and said to go on.
- Never commit or push. The person does both.
- Run the tests with `npm test`.
- `./step` and the `steps/` folder hold the finished example. Do not read or change `steps/`.
- If a step forces a change to a mock in `test/app.mocks.test.js`, keep it in the same step, and say so in the hand over under "What changed": which mock, why the old tests would fail without it, and that the new line tests nothing about the new behaviour.
