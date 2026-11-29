import { beforeAll, describe, expect, it } from "vitest";
import { issueToken, verifyToken } from "@/lib/unlock";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 1);

beforeAll(() => {
  process.env.UNLOCK_SECRET = "test-secret-only-for-vitest";
});

describe("unlock token", () => {
  it("accepts a fresh token", () => {
    expect(verifyToken(issueToken(30, NOW), NOW + DAY)).toBe(true);
  });

  it("rejects an expired token", () => {
    expect(verifyToken(issueToken(1, NOW), NOW + 2 * DAY)).toBe(false);
  });

  it("rejects a forged token", () => {
    const [exp, sig] = issueToken(30, NOW).split(".");
    const later = String(Number(exp) + 365 * DAY);
    expect(verifyToken(`${later}.${sig}`, NOW)).toBe(false);
    expect(verifyToken(`${exp}.${sig.slice(0, -1)}x`, NOW)).toBe(false);
    expect(verifyToken(`${exp}.`, NOW)).toBe(false);
    expect(verifyToken("junk", NOW)).toBe(false);
    expect(verifyToken(null, NOW)).toBe(false);
  });
});
