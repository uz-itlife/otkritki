"use client";

import { useEffect, useState } from "react";
import { render, type CardState } from "@/engine/postcard";
import { canRecord, recordFlip } from "@/lib/video";
import { buildFiles, canShareFiles, saveBlob, saveFiles, shareFiles, type Format, type PdfKind } from "@/lib/download";
import { SITE_URL } from "@/lib/site";
import { langFromPreset } from "@/lib/cardMeta";
import { goal } from "@/lib/metrika";
import { useLang, useT } from "@/i18n";
import { Sel, type Patch } from "./controls";

type Img = HTMLImageElement | null;

/** The video as a shareable file, or null when the share sheet won't take it (webm on most phones). */
function videoFile(v: { blob: Blob; ext: string }, name: string): File | null {
  const f = new File([v.blob], `${name}.${v.ext}`, { type: v.ext === "mp4" ? "video/mp4" : "video/webm" });
  try { return navigator.canShare?.({ files: [f] }) ? f : null; } catch { return null; }
}

export function VideoPanel({ s, img }: { s: CardState; img: Img }) {
  const D = useT();
  const T = D.editor;
  const VD = T.video;
  const DL = T.download;
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [video, setVideo] = useState<{ blob: Blob; ext: string; url: string } | null>(null);
  useEffect(() => () => { if (video) URL.revokeObjectURL(video.url); }, [video]);

  const record = async () => {
    if (!canRecord()) { setStatus(VD.unsupported); return; }
    setBusy(true);
    setStatus(VD.recording);
    try {
      const { blob, ext } = await recordFlip(s, img, D.shared.make);
      setVideo({ blob, ext, url: URL.createObjectURL(blob) });
      goal("video_record");
      setStatus(VD.done(ext, (blob.size / 1048576).toFixed(1)));
    } catch {
      setStatus(VD.failed);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="panel">
      <h2>{VD.title}</h2>
      <p className="note">{VD.note}</p>
      <div className="acts">
        <button type="button" className="btn solid" disabled={busy} onClick={record}>{VD.record}</button>
        {video && <button type="button" className="btn" onClick={() => { saveBlob(video.blob, `${DL.files.video}.${video.ext}`); goal("video_download"); }}>{VD.download}</button>}
        {video && videoFile(video, DL.files.video) && (
          <button type="button" className="btn" onClick={() => shareFiles([videoFile(video, DL.files.video)!], DL.shareText(SITE_URL)).then((ok) => { if (ok) goal("video_download"); }, () => setStatus(VD.failed))}>{DL.send}</button>
        )}
        <span className="note" aria-live="polite">{status}</span>
      </div>
      {video && <video src={video.url} controls playsInline loop autoPlay muted />}
    </div>
  );
}

const jpegBlob = (c: HTMLCanvasElement, q: number) =>
  new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("jpeg"))), "image/jpeg", q));

/** The link preview: the spread on the desk, 1200×630. */
function previewCanvas(s: CardState, img: Img) {
  const sp = render.spread(s, img);
  const c = render.desk(s, 1200, 630);
  const k = Math.min(1200 / sp.width, 630 / sp.height);
  const w = sp.width * k, h = sp.height * k;
  c.getContext("2d")!.drawImage(sp, (1200 - w) / 2, (630 - h) / 2, w, h);
  return c;
}

/** The uploaded picture, at most 1600 px on the long side and under 2 MB. */
async function ownJpeg(im: HTMLImageElement): Promise<Blob> {
  const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight));
  const c = document.createElement("canvas");
  c.width = Math.round(im.naturalWidth * k);
  c.height = Math.round(im.naturalHeight * k);
  c.getContext("2d")!.drawImage(im, 0, 0, c.width, c.height);
  for (const q of [0.88, 0.8, 0.7, 0.6, 0.5]) {
    const b = await jpegBlob(c, q);
    if (b.size <= 2 * 1024 * 1024) return b;
  }
  throw new Error("big");
}

/** Saves the card on the site (90 days) and gives a short /c/<id> link. */
export function SharePanel({ s, img }: { s: CardState; img: Img }) {
  const T = useT();
  const SH = T.editor.share;
  const { lang: ui } = useLang();
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);
  const [link, setLink] = useState<string | null>(null);
  const canShare = useCanShareLink();

  const save = async () => {
    setBusy(true);
    setFailed(false);
    setLink(null);
    setStatus(SH.saving);
    try {
      const lang = langFromPreset(s.preset, ui);
      const form = new FormData();
      form.set("state", JSON.stringify(s));
      form.set("lang", lang);
      form.set("preview", await jpegBlob(previewCanvas(s, img), 0.85), "preview.jpg");
      if (s.src === "own" && img) form.set("own", await ownJpeg(img), "own.jpg");
      const r = await fetch("/api/cards", { method: "POST", body: form });
      const out = (await r.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!r.ok || !out.url) throw new Error(out.error || String(r.status));
      setLink(out.url);
      goal("link_create", { lang });
      setStatus("");
    } catch (e) {
      setFailed(true);
      setStatus(`${SH.failed} ${e instanceof Error && e.message.length > 3 ? e.message : ""}`.trim());
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    if (!link) return;
    try { await navigator.clipboard.writeText(link); setStatus(SH.copied); } catch { setStatus(SH.manual); }
  };
  const send = () => { if (link) navigator.share({ url: link, text: T.share.titleTail }).then(() => goal("share", { what: "link" }), () => {}); };

  return (
    <div className="panel">
      <h2>{SH.title}</h2>
      <div className="acts">
        <button type="button" className="btn solid" disabled={busy} onClick={save}>{busy ? SH.saving : failed ? SH.retry : SH.get}</button>
      </div>
      {link && (
        <>
          <input type="text" readOnly value={link} aria-label={SH.field} onFocus={(e) => e.currentTarget.select()} />
          <div className="acts">
            <button type="button" className="btn" onClick={copy}>{SH.copy}</button>
            {canShare && <button type="button" className="btn solid" onClick={send}>{T.editor.download.send}</button>}
          </div>
        </>
      )}
      <p className={failed ? "note warn" : "note"} aria-live="polite">{status}</p>
      <p className="note">{SH.note}</p>
    </div>
  );
}

function useCanShareLink() {
  const [ok, setOk] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOk(typeof navigator !== "undefined" && !!navigator.share), []);
  return ok;
}

type Files = ReturnType<typeof useT>["editor"]["download"]["files"];

function itemsFor(s: CardState, img: Img, F: Files): [string, HTMLCanvasElement][] {
  switch (s.dlWhat) {
    case "front": return [[F.front, render.front(s, img)]];
    case "back": return [[F.back, render.back(s, img)]];
    case "both": return [[F.front, render.front(s, img)], [F.back, render.back(s, img)]];
    case "spread": return [[F.spread, render.spread(s, img)]];
    default: {
      const pages = render.notebook(s, img);
      return pages.map((c, i) => [pages.length > 1 ? `${F.nb} ${i + 1}` : F.nb, c]);
    }
  }
}

const pdfKind = (w: string): PdfKind => (w === "spread" ? "spread" : w === "nb" ? "notebook" : "card");
const pdfName = (w: string, F: Files) => F[w as keyof Files] ?? F.front;

/** canShare needs the browser, so it is read after mount to keep the server render identical. */
function useCanShare() {
  const [ok, setOk] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOk(canShareFiles()), []);
  return ok;
}

export function DownloadPanel({ s, img, patch }: { s: CardState; img: Img; patch: Patch }) {
  const DL = useT().editor.download;
  const canShare = useCanShare();
  const [note, setNote] = useState<string | null>(null);
  const go = async (fmt: Format) => {
    try {
      const spot = render.backLink(s);
      const page = s.dlWhat === "back" ? 0 : s.dlWhat === "both" ? 1 : -1;
      const link = spot && page >= 0 ? { page, ...spot } : undefined;
      await saveFiles(await buildFiles(itemsFor(s, img, DL.files), fmt, pdfKind(s.dlWhat), pdfName(s.dlWhat, DL.files), link));
      goal("download", { what: s.dlWhat, format: fmt });
      setNote(DL.done(fmt));
    } catch (e) {
      setNote(DL.failed(e instanceof Error ? e.message : String(e)));
    }
  };
  const send = async () => {
    try {
      if (await shareFiles(await buildFiles(itemsFor(s, img, DL.files), "jpg", "card", DL.files.front), DL.shareText(SITE_URL))) goal("share", { what: s.dlWhat });
    } catch (e) {
      setNote(DL.failed(e instanceof Error ? e.message : String(e)));
    }
  };
  return (
    <div className="panel">
      <h2>{DL.title}</h2>
      <Sel k="dlWhat" label={DL.what} opts={DL.whatOpts} s={s} patch={patch} />
      <div className="acts">
        {canShare && <button type="button" className="btn solid" onClick={send}>{DL.send}</button>}
        {(["png", "jpg", "jfif", "pdf"] as const).map((f) => (
          <button key={f} type="button" className="btn" onClick={() => go(f)}>{f.toUpperCase()}</button>
        ))}
      </div>
      <p className="note">{DL.tgHint}</p>
      <p className="note" aria-live="polite">{note ?? DL.note}</p>
    </div>
  );
}
