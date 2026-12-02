import { BlobError, del, list, put } from "@vercel/blob";
import { ID_RE, isLang, makeId, type StoredCard } from "./cardMeta";

/* Server only. Cards live in Vercel Blob as cards/<id>/{card.json,preview.jpg,own.jpg}.
   Blob credentials stay on the server: OIDC (BLOB_STORE_ID) on Vercel, or BLOB_READ_WRITE_TOKEN. */

export const KEEP_DAYS = 90;

/** Public base URL of the store, e.g. https://abc.public.blob.vercel-storage.com */
function storeBase(): string | null {
  let id = process.env.BLOB_STORE_ID?.trim();
  if (!id) id = process.env.BLOB_READ_WRITE_TOKEN?.split("_")[3];
  if (!id) return null;
  return `https://${id.replace(/^store_/, "").toLowerCase()}.public.blob.vercel-storage.com`;
}

export async function readCard(id: string): Promise<StoredCard | null> {
  const base = storeBase();
  if (!base || !ID_RE.test(id)) return null;
  const r = await fetch(`${base}/cards/${id}/card.json`, { cache: "no-store" }).catch(() => null);
  if (!r?.ok) return null;
  const c = (await r.json().catch(() => null)) as StoredCard | null;
  return c && typeof c.state === "object" && isLang(c.lang) ? c : null;
}

export const previewUrl = (id: string) => `${storeBase()}/cards/${id}/preview.jpg`;

const OPTS = { access: "public", addRandomSuffix: false, allowOverwrite: false } as const;
const JPEG = { ...OPTS, contentType: "image/jpeg", cacheControlMaxAge: 31536000 } as const;
const taken = (e: unknown) => e instanceof BlobError && /exist/i.test(e.message);

/** Writes own.jpg (if any), card.json, preview.jpg. The first write fails on a taken id; then a new id is tried. */
export async function saveCard(card: Omit<StoredCard, "ownUrl">, preview: Blob, own: Blob | null): Promise<string> {
  for (let i = 0; i < 5; i++) {
    const id = makeId();
    const dir = `cards/${id}/`;
    try {
      const ownUrl = own ? (await put(dir + "own.jpg", own, JPEG)).url : undefined;
      const body: StoredCard = ownUrl ? { ...card, ownUrl } : card;
      await put(dir + "card.json", JSON.stringify(body), { ...OPTS, contentType: "application/json" });
      await put(dir + "preview.jpg", preview, JPEG);
      return id;
    } catch (e) {
      if (!taken(e)) throw e;
    }
  }
  throw new Error("no free id");
}

/** Deletes card files older than KEEP_DAYS with one paged list. Returns how many were removed. */
export async function cleanup(now = Date.now()): Promise<number> {
  const edge = now - KEEP_DAYS * 864e5;
  const old: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: "cards/", cursor, limit: 1000 });
    for (const b of page.blobs) if (new Date(b.uploadedAt).getTime() < edge) old.push(b.url);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  for (let i = 0; i < old.length; i += 500) await del(old.slice(i, i + 500));
  return old.length;
}
