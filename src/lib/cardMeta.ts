/* Pure helpers for stored cards: shared by the API, the /c/[id] page and the tests. */

export const LANG_IDS = ["ru", "uzc", "uzl", "kaac", "kaal"] as const;
export type LangId = (typeof LANG_IDS)[number];
export const isLang = (v: unknown): v is LangId => typeof v === "string" && (LANG_IDS as readonly string[]).includes(v);

/** Open Graph locales for the five languages. */
export const OG_LOCALE: Record<LangId, string> = { ru: "ru_RU", uzc: "uz_UZ", uzl: "uz_UZ", kaac: "kaa_UZ", kaal: "kaa_UZ" };

/** A preset greeting carries its language ("kaal:7"); custom text takes the interface language. */
export function langFromPreset(preset: string, ui: LangId): LangId {
  const id = preset.split(":")[0];
  return preset.includes(":") && isLang(id) ? id : ui;
}

/** Start of the greeting for link previews: one line, at most `max` characters, cut at a word. */
export function describe(text: string, max = 160): string {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max - 1);
  const sp = cut.lastIndexOf(" ");
  return (sp > max / 2 ? cut.slice(0, sp) : cut).replace(/[\s,.;:!?—-]+$/, "") + "…";
}

/** Page title: "🎄 {signature} — {phrase}", or only the phrase without a signature. */
export const cardTitle = (sign: string, phrase: string) => (sign.trim() ? `🎄 ${sign.trim()} — ${phrase}` : phrase);

export const ID_RE = /^[A-Za-z0-9]{6,7}$/;
const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/** 7 random letters and digits; 248 is the largest multiple of 62 below 256, so there is no bias. */
export function makeId(len = 7): string {
  let out = "";
  while (out.length < len) {
    for (const b of crypto.getRandomValues(new Uint8Array(len * 2))) {
      if (b < 248 && out.length < len) out += ABC[b % 62];
    }
  }
  return out;
}

/** Width and height from a JPEG's SOF marker, or null if the bytes are not a JPEG. */
export function jpegSize(b: Uint8Array): { w: number; h: number } | null {
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null;
    const m = b[i + 1];
    const len = (b[i + 2] << 8) | b[i + 3];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { h: (b[i + 5] << 8) | b[i + 6], w: (b[i + 7] << 8) | b[i + 8] };
    }
    i += 2 + len;
  }
  return null;
}

/** What /api/cards keeps in cards/<id>/card.json. */
export type StoredCard = { state: Record<string, unknown>; lang: LangId; created: string; ownUrl?: string };
