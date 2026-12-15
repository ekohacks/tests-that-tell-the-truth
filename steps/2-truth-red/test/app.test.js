import { test } from "node:test";
import assert from "node:assert/strict";
import { App } from "../src/app.js";
import { CommandLine } from "../src/command_line.js";
import { AttemptStore } from "../src/attempt_store.js";

const RIGHT = "correct horse battery staple";

function login(attempts, user, password) {
  const commandLine = CommandLine.createNull({ args: [ user, password ] });
  const output = commandLine.trackOutput();

  new App(commandLine, attempts).run();

  return output.data;
}

test("welcomes a user with the right password", () => {
  const attempts = AttemptStore.createNull();

  assert.deepEqual(login(attempts, "alice", RIGHT), [ "welcome, alice\n" ]);
});

test("locks the account after three failed attempts", () => {
  const attempts = AttemptStore.createNull();

  login(attempts, "alice", "wrong");
  login(attempts, "alice", "wrong");
  login(attempts, "alice", "wrong");

  assert.deepEqual(login(attempts, "alice", RIGHT), [ "account locked\n" ]);
});
