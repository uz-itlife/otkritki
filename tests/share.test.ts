import { describe, expect, it } from "vitest";
import { DEFAULTS, type CardState } from "@/engine/postcard";
import { decodeCard, encodeCard } from "@/lib/share";

describe("share link", () => {
  it("round-trips a card through the hash", async () => {
    const card: CardState = { ...DEFAULTS, text: "С Новым годом!\nЯнги йил муборак!", to: "Бахром", stamp: 3, worn: true };
    const hash = await encodeCard(card);
    expect(hash.startsWith("1.")).toBe(true);
    expect(hash).toMatch(/^1\.[A-Za-z0-9_-]+$/);
    const back = await decodeCard("#" + hash);
    expect(back).not.toBeNull();
    expect(back!.text).toBe(card.text);
    expect(back!.to).toBe(card.to);
    expect(back!.stamp).toBe(3);
    expect(back!.worn).toBe(true);
  });

  it("keeps defaults out of the link", async () => {
    const back = await decodeCard(await encodeCard({ ...DEFAULTS }));
    expect(back).toEqual(expect.objectContaining({ text: DEFAULTS.text, sign: DEFAULTS.sign }));
  });

  it("returns null for a broken link", async () => {
    expect(await decodeCard("")).toBeNull();
    expect(await decodeCard("#2.abc")).toBeNull();
    expect(await decodeCard("#1.%%%не-base64")).toBeNull();
    expect(await decodeCard("#1.AAAA")).toBeNull();
  });
});
