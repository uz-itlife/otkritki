/* Picture sets built by `npm run cards` into public/cards/. */
export type CardSet = "soviet" | "modern" | "y2027";
export const CARD_SETS: CardSet[] = ["soviet", "modern", "y2027"];

export interface CardItem { id: string; name: string; text: boolean; w: number; h: number; src: string; thumb: string }
export type Manifest = Record<CardSet, CardItem[]>;

let manifest: Promise<Manifest> | null = null;

export function loadManifest(): Promise<Manifest> {
  manifest ??= fetch("/cards/cards.json")
    .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then((m: Partial<Manifest>) => Object.fromEntries(CARD_SETS.map((s) => [s, Array.isArray(m[s]) ? m[s] : []])) as Manifest)
    .catch((e) => { manifest = null; throw e; });
  return manifest;
}

export function findCard(m: Manifest, id: string): CardItem | undefined {
  for (const s of CARD_SETS) { const it = m[s].find((c) => c.id === id); if (it) return it; }
  return undefined;
}

const images = new Map<string, Promise<HTMLImageElement>>();

/** Loads a full-size picture once; later calls reuse it. */
export function loadImage(src: string): Promise<HTMLImageElement> {
  let p = images.get(src);
  if (!p) {
    p = new Promise((resolve, reject) => {
      const im = new Image();
      im.decoding = "async";
      im.onload = () => resolve(im);
      im.onerror = () => { images.delete(src); reject(new Error("image")); };
      im.src = src;
    });
    images.set(src, p);
  }
  return p;
}

/** The picture a card state points at: null for drawn scenes or when it can't be found. */
export async function imageFor(src: string): Promise<HTMLImageElement | null> {
  if (!src.startsWith("card:")) return null;
  const it = findCard(await loadManifest(), src.slice(5));
  return it ? loadImage(it.src) : null;
}
