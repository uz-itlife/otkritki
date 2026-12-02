import { sanitize } from "@/engine/postcard";
import { isLang, jpegSize } from "@/lib/cardMeta";
import { saveCard } from "@/lib/cardStore";

/* POST /api/cards (multipart): state, lang, preview (JPEG 1200×630), own (optional JPEG). Answers {id, url}. */

const MAX_STATE = 20 * 1024;
const MAX_TEXT = 3000;
const MAX_PREVIEW = 1.5 * 1024 * 1024;
const MAX_OWN = 2 * 1024 * 1024;
const OWN_SIDE = 1600;

/* 20 cards an hour per IP. In memory: each server instance counts on its own, which is enough against a runaway script. */
const HOUR = 3600e3;
const LIMIT = 20;
const hits = new Map<string, number[]>();
function limited(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < HOUR);
  if (recent.length >= LIMIT) { hits.set(ip, recent); return true; }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < HOUR)) hits.delete(k);
  return false;
}

const bad = (msg: string, status = 400) => Response.json({ error: msg }, { status });

async function jpeg(v: FormDataEntryValue | null, max: number) {
  if (!(v instanceof Blob) || v.size === 0) return null;
  if (v.size > max) return "big" as const;
  const bytes = new Uint8Array(await v.arrayBuffer());
  const size = jpegSize(bytes);
  return size ? { blob: new Blob([bytes], { type: "image/jpeg" }), ...size } : ("bad" as const);
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "?";
  if (limited(ip)) return bad("Слишком много открыток за час. Попробуйте позже.", 429);

  let form: FormData;
  try { form = await req.formData(); } catch { return bad("Запрос не похож на открытку."); }

  const raw = form.get("state");
  if (typeof raw !== "string" || !raw) return bad("Нет данных открытки.");
  if (new TextEncoder().encode(raw).length > MAX_STATE) return bad("Данные открытки больше 20 КБ.");
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { return bad("Данные открытки повреждены."); }
  const state = sanitize(parsed);
  if (state.text.length > MAX_TEXT) return bad(`Текст поздравления длиннее ${MAX_TEXT} символов.`);
  const keep: Partial<typeof state> & Pick<typeof state, "src"> = { ...state };
  delete keep.tab;
  delete keep.dlWhat;

  const lang = form.get("lang");
  if (!isLang(lang)) return bad("Неизвестный язык.");

  const preview = await jpeg(form.get("preview"), MAX_PREVIEW);
  if (!preview) return bad("Нет картинки для превью.");
  if (preview === "big") return bad("Превью больше 1,5 МБ.");
  if (preview === "bad" || preview.w !== 1200 || preview.h !== 630) return bad("Превью должно быть JPEG 1200×630.");

  const own = await jpeg(form.get("own"), MAX_OWN);
  if (own === "big") return bad("Своя картинка больше 2 МБ.");
  if (own === "bad" || (own && Math.max(own.w, own.h) > OWN_SIDE)) return bad(`Своя картинка должна быть JPEG не больше ${OWN_SIDE} пикселей.`);
  if (keep.src === "own" && !own) return bad("Своя картинка не пришла.");

  try {
    const id = await saveCard({ state: keep, lang, created: new Date().toISOString() }, preview.blob, keep.src === "own" && own ? own.blob : null);
    return Response.json({ id, url: `${new URL(req.url).origin}/c/${id}` });
  } catch (e) {
    console.error("cards: save failed", e);
    return bad("Не получилось сохранить открытку. Попробуйте ещё раз.", 500);
  }
}
