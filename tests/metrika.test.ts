import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe("metrika goals", () => {
  it("do nothing and don't throw without the counter id", async () => {
    vi.stubEnv("NEXT_PUBLIC_YM_ID", "");
    const { goal, hit } = await import("@/lib/metrika");
    expect(() => goal("download", { what: "front", format: "png" })).not.toThrow();
    expect(() => hit("/")).not.toThrow();
  });

  it("don't throw when the counter itself fails", async () => {
    vi.stubEnv("NEXT_PUBLIC_YM_ID", "123");
    vi.stubGlobal("window", { ym: () => { throw new Error("blocked"); } });
    const { goal } = await import("@/lib/metrika");
    expect(() => goal("help_open")).not.toThrow();
  });

  it("call reachGoal with the counter id and params", async () => {
    vi.stubEnv("NEXT_PUBLIC_YM_ID", "123");
    const ym = vi.fn();
    vi.stubGlobal("window", { ym });
    const { goal } = await import("@/lib/metrika");
    goal("link_create", { lang: "kaal" });
    expect(ym).toHaveBeenCalledWith(123, "reachGoal", "link_create", { lang: "kaal" });
  });

  it("queue goals until the tag loads", async () => {
    vi.stubEnv("NEXT_PUBLIC_YM_ID", "123");
    const w: { ym?: { a?: unknown[][] } } = {};
    vi.stubGlobal("window", w);
    const { goal } = await import("@/lib/metrika");
    goal("video_record");
    expect(w.ym?.a).toEqual([[123, "reachGoal", "video_record", undefined]]);
  });
});
