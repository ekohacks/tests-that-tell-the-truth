import * as passwords from "./passwords.js";
import { CommandLine } from "./command_line.js";
import { AttemptStore } from "./attempt_store.js";

export class App {

  static create() {
    return new App(CommandLine.create(), AttemptStore.create());
  }

  constructor(commandLine, attempts) {
    this._commandLine = commandLine;
    this._attempts = attempts;
  }

  run() {
    const args = this._commandLine.args();
    if (args.length !== 2) {
      this._commandLine.writeOutput("Usage: login user password\n");
      return;
    }
    const [ user, password ] = args;

    if (!passwords.matches(user, password)) {
      this._attempts.record(user);
      this._commandLine.writeOutput("access denied\n");
      return;
    }

    this._commandLine.writeOutput(`welcome, ${user}\n`);
  }

}
