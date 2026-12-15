import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { App } from "../src/app.js";

const RIGHT = "correct horse battery staple";

function mockCommandLine(args) {
  return {
    args: mock.fn(() => args),
    writeOutput: mock.fn(),
  };
}

function mockAttempts(failures = []) {
  return {
    record: mock.fn(),
    failuresFor: mock.fn(() => failures),
  };
}

function written(mockFn) {
  return mockFn.mock.calls.map((call) => call.arguments[0]);
}

test("welcomes a user with the right password", () => {
  const commandLine = mockCommandLine([ "alice", RIGHT ]);

  new App(commandLine, mockAttempts()).run();

  assert.deepEqual(written(commandLine.writeOutput), [ "welcome, alice\n" ]);
});

test("denies a wrong password and records the failure", () => {
  const commandLine = mockCommandLine([ "alice", "wrong" ]);
  const attempts = mockAttempts();

  new App(commandLine, attempts).run();

  assert.deepEqual(written(commandLine.writeOutput), [ "access denied\n" ]);
  assert.deepEqual(written(attempts.record), [ "alice" ]);
});

test("writes usage when the user or the password is missing", () => {
  const commandLine = mockCommandLine([]);

  new App(commandLine, mockAttempts()).run();

  assert.deepEqual(written(commandLine.writeOutput), [ "Usage: login user password\n" ]);
});

test("locks the account after three failed attempts", () => {
  const commandLine = mockCommandLine([ "alice", RIGHT ]);

  new App(commandLine, mockAttempts([ "09:00", "09:01", "09:02" ])).run();

  assert.deepEqual(written(commandLine.writeOutput), [ "account locked\n" ]);
});
