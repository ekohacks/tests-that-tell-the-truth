// Based on James Shore's Testing Without Mocks example. Copyright Titanium I.T. LLC.
import EventEmitter from "node:events";

export class CommandLine {

  static create() {
    return new CommandLine(process);
  }

  // The real class with the outside world switched off.
  static createNull({ args = [] } = {}) {
    return new CommandLine(new StubbedProcess(args));
  }

  constructor(proc) {
    this._process = proc;
    this._emitter = new EventEmitter();
  }

  args() {
    return this._process.argv.slice(2);
  }

  writeOutput(text) {
    this._process.stdout.write(text);
    this._emitter.emit("output", text);
  }

  trackOutput() {
    const data = [];
    this._emitter.on("output", (text) => data.push(text));
    return { data };
  }

}

class StubbedProcess {

  constructor(args) {
    this.argv = [ "stubbed_node", "stubbed_script.js", ...args ];
    this.stdout = { write() {} };
  }

}
