import { createHmac, timingSafeEqual } from "node:crypto";

/* Paid access is a signed token kept in the buyer's browser: `<expiry>.<signature>`. */
const DAY = 24 * 60 * 60 * 1000;

function secret(): string {
  const s = process.env.UNLOCK_SECRET;
  if (!s || s.length < 16) throw new Error("UNLOCK_SECRET is not set (at least 16 characters).");
  return s;
}
const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

export function issueToken(days = 30, now = Date.now()): string {
  const exp = String(now + days * DAY);
  return `${exp}.${sign(exp)}`;
}

export function verifyToken(token: string | null | undefined, now = Date.now()): boolean {
  if (!token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) < now) return false;
  const want = Buffer.from(sign(exp));
  const got = Buffer.from(sig);
  return want.length === got.length && timingSafeEqual(want, got);
}
