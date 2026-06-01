import "server-only";
import bcrypt from "bcryptjs";

// OWASP-recommended work factor (2025+). Higher = slower to brute-force.
const SALT_ROUNDS = 12;

/** Hash a plaintext password for storage. Never store the raw password. */
export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

/** Constant-time comparison of a plaintext password against a stored hash. */
export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
