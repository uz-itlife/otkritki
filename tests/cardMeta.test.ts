import { describe as group, expect, it } from "vitest";
import { cardTitle, describe, ID_RE, jpegSize, langFromPreset, makeId } from "@/lib/cardMeta";

group("link preview description", () => {
  it("keeps a short greeting as one line", () => {
    expect(describe("С Новым годом!\nСчастья  вам!")).toBe("С Новым годом! Счастья вам!");
  });

  it("cuts a long greeting at a word and adds an ellipsis", () => {
    const text = "Пусть исполняются желанья, пусть происходят чудеса, ".repeat(6);
    const d = describe(text);
    expect(d.length).toBeLessThanOrEqual(160);
    expect(d.endsWith("…")).toBe(true);
    expect(text.replace(/\s+/g, " ").startsWith(d.slice(0, -1))).toBe(true);
    expect(d).not.toMatch(/[ ,]…$/);
  });

  it("cuts a single long word too", () => {
    expect(describe("а".repeat(300), 20)).toBe("а".repeat(19) + "…");
  });
});

group("card language", () => {
  it("comes from the preset prefix", () => {
    expect(langFromPreset("kaal:7", "ru")).toBe("kaal");
    expect(langFromPreset("uzc:0", "kaac")).toBe("uzc");
  });

  it("falls back to the interface language for custom text", () => {
    expect(langFromPreset("custom", "uzl")).toBe("uzl");
    expect(langFromPreset("xx:1", "kaac")).toBe("kaac");
  });
});

group("stored card helpers", () => {
  it("makes 7-character ids from letters and digits", () => {
    for (let i = 0; i < 50; i++) expect(makeId()).toMatch(ID_RE);
  });

  it("builds the title with and without a signature", () => {
    expect(cardTitle(" Бахром ", "С Новым годом!")).toBe("🎄 Бахром — С Новым годом!");
    expect(cardTitle("", "С Новым годом!")).toBe("С Новым годом!");
  });

  it("reads JPEG size from the SOF marker", () => {
    const sof = [0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, 0, 0xff, 0xc0, 0, 17, 8, 0x02, 0x76, 0x04, 0xb0, 3, 0, 0, 0, 0];
    expect(jpegSize(new Uint8Array(sof))).toEqual({ w: 1200, h: 630 });
    expect(jpegSize(new Uint8Array([0x89, 0x50, 0x4e, 0x47]))).toBeNull();
  });
});
