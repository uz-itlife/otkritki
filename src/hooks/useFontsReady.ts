"use client";

import { useEffect, useState } from "react";
import { HANDS } from "@/engine/postcard";

/* Every glyph set the cards use: Russian, Uzbek and Karakalpak, both alphabets. */
const SAMPLE = "Абвгд ҚқҢңҒғҮүӨөҲҳӘәЎў Aa Ǵǵ Ńń ı á ó ú o‘";
const FAMILIES = [
  ...HANDS.map((h) => `${h.w} 30px "${h.f}"`),
  '30px "Marck Script"', '30px "Lobster"', '30px "Pacifico"', '30px "Great Vibes"',
  '30px "Ruslan Display"', '30px "Kelly Slab"',
  '700 20px "PT Sans"', '20px "PT Sans"', 'italic 700 20px "PT Serif"',
];

let ready: Promise<void> | null = null;
let done = false;

/** True once the handwriting and title fonts are loaded; canvas must not draw before that. */
export function useFontsReady(): boolean {
  const [ok, setOk] = useState(done);
  useEffect(() => {
    if (done) return;
    let alive = true;
    ready ??= Promise.all(FAMILIES.map((f) => document.fonts.load(f, SAMPLE)))
      .then(() => undefined, () => undefined)
      .finally(() => { done = true; });
    ready.then(() => { if (alive) setOk(true); });
    return () => { alive = false; };
  }, []);
  return ok;
}
