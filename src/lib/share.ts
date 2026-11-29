import { sanitize, DEFAULTS, type CardState } from "@/engine/postcard";

/* A shared card lives entirely in the link's #hash: the server never sees the greeting. */
const SKIP: (keyof CardState)[] = ["tab", "dlWhat"];

function toB64url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64url(str: string): Uint8Array {
  const b = atob(str.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(b, (ch) => ch.charCodeAt(0));
}
async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Blob([bytes as BlobPart]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

/** Only fields that differ from the defaults go into the link. */
export async function encodeCard(state: CardState): Promise<string> {
  const diff: Partial<CardState> = {};
  for (const k of Object.keys(DEFAULTS) as (keyof CardState)[]) {
    if (SKIP.includes(k)) continue;
    if (state[k] !== DEFAULTS[k]) (diff as Record<string, unknown>)[k] = state[k];
  }
  const raw = new TextEncoder().encode(JSON.stringify(diff));
  return "1." + toB64url(await pipe(raw, new CompressionStream("deflate-raw")));
}

export async function decodeCard(hash: string): Promise<CardState | null> {
  const h = hash.replace(/^#/, "");
  if (!h.startsWith("1.")) return null;
  try {
    const raw = await pipe(fromB64url(h.slice(2)), new DecompressionStream("deflate-raw"));
    return sanitize(JSON.parse(new TextDecoder().decode(raw)));
  } catch {
    return null;
  }
}
