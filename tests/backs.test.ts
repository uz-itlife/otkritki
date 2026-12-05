import { createCanvas } from "@napi-rs/canvas";
import { beforeAll, describe, expect, it } from "vitest";

// The engine makes canvases through document.createElement; node has no DOM.
beforeAll(() => {
  (globalThis as unknown as { document: unknown }).document = {
    createElement: () => createCanvas(1, 1),
  };
});

const LONG = "Жаңа жыл бәршеге тек жақсылықлар әкелсин! ".repeat(60);

describe("back templates", () => {
  it("sanitize turns an unknown back into classic", async () => {
    const { sanitize } = await import("@/engine/postcard");
    expect(sanitize({ back: "nope" }).back).toBe("classic");
    expect(sanitize({ back: 5 }).back).toBe("classic");
    expect(sanitize({ back: "night" }).back).toBe("night");
    expect(sanitize({}).back).toBe("classic");
  }, 60_000);

  it("all 11 templates render with empty and very long text", async () => {
    const { render, BACKS } = await import("@/engine/postcard");
    expect(BACKS).toHaveLength(11);
    for (const { id } of BACKS) {
      for (const st of [
        { back: id, text: "", sign: "", signPrefix: "", to: "", addr: "", zip: "", pmDate: "" },
        { back: id, text: LONG, sign: LONG.slice(0, 300), to: LONG.slice(0, 200), addr: LONG.slice(0, 400), zip: "123456", signAlign: "right" as const, hand: 140, worn: true },
      ]) {
        const c = render.back(st);
        expect(c.width, id).toBe(1280);
        expect(c.height, id).toBe(918);
      }
    }
  }, 180_000);

  it("ornament front frames fit landscape and portrait", async () => {
    const { render } = await import("@/engine/postcard");
    for (const frame of ["ramhorn", "stitch", "geo"])
      for (const orient of ["land", "port"] as const) {
        const c = render.front({ frame, orient, titlePos: "top-left" });
        expect(Math.min(c.width, c.height), frame).toBeGreaterThan(0);
      }
  }, 120_000);

  it("thumbnails draw into a small canvas", async () => {
    const { render } = await import("@/engine/postcard");
    const c = createCanvas(240, 172);
    expect(() => render.backThumb({}, c as unknown as HTMLCanvasElement, "stitch")).not.toThrow();
  }, 60_000);
});
