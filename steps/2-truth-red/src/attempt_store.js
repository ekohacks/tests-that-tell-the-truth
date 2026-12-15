// Remembers failed logins in a file, so they survive between runs.
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const FILE = fileURLToPath(new URL("../attempts.json", import.meta.url));

export class AttemptStore {

  static create() {
    return new AttemptStore(fs, FILE);
  }

  // The real class with the disk switched off.
  static createNull() {
    return new AttemptStore(new StubbedFs(), "stubbed.json");
  }

  constructor(fileSystem, file) {
    this._fs = fileSystem;
    this._file = file;
  }

  // Adds one failed login for this user, with the time it happened.
  record(user) {
    const all = this._readAll();
    all[user] = [ ...(all[user] ?? []), new Date().toISOString() ];
    this._fs.writeFileSync(this._file, JSON.stringify(all, null, 2));
  }

  // The times of this user's failed logins, oldest first.
  failuresFor(user) {
    return this._readAll()[user] ?? [];
  }

  _readAll() {
    if (!this._fs.existsSync(this._file)) return {};
    return JSON.parse(this._fs.readFileSync(this._file, "utf8"));
  }

}

class StubbedFs {

  constructor() {
    this._files = {};
  }

  existsSync(file) {
    return file in this._files;
  }

  readFileSync(file) {
    return this._files[file];
  }

  writeFileSync(file, text) {
    this._files[file] = text;
  }

}
