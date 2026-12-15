// One demo user. The password is stored as a hash and compared in constant time.
import { scryptSync, timingSafeEqual } from "node:crypto";

const SALT = "beyond-code-dojo";
const USERS = {
  alice: "267e5d1f90c211587fb73677d91ce69d8c7d324a4de0ddc0c404c6cdfce0ec1f",
};

export function matches(user, password) {
  const stored = USERS[user];
  if (stored === undefined) return false;
  return timingSafeEqual(Buffer.from(stored, "hex"), scryptSync(password, SALT, 32));
}
