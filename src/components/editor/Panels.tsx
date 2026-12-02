"use client";

import { useEffect, useState } from "react";
import { render, type CardState } from "@/engine/postcard";
import { canRecord, recordFlip } from "@/lib/video";
import { buildFiles, canShareFiles, saveBlob, saveFiles, shareFiles, type Format, type PdfKind } from "@/lib/download";
import { SITE_URL } from "@/lib/site";
import { encodeCard } from "@/lib/share";
import { useT } from "@/i18n";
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
        {video && <button type="button" className="btn" onClick={() => saveBlob(video.blob, `${DL.files.video}.${video.ext}`)}>{VD.download}</button>}
        {video && videoFile(video, DL.files.video) && (
          <button type="button" className="btn" onClick={() => shareFiles([videoFile(video, DL.files.video)!], DL.shareText(SITE_URL)).catch(() => setStatus(VD.failed))}>{DL.send}</button>
        )}
        <span className="note" aria-live="polite">{status}</span>
      </div>
      {video && <video src={video.url} controls playsInline loop autoPlay muted />}
    </div>
  );
}

/** The whole card goes into the link's #hash; an uploaded picture can't, so it falls back to the drawn scene. */
export function SharePanel({ s }: { s: CardState }) {
  const SH = useT().editor.share;
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [link, setLink] = useState<string | null>(null);
  const own = s.src === "own";

  const share = async () => {
    setBusy(true);
    setLink(null);
    try {
      const st: CardState = own ? { ...s, src: "scene", picCat: "drawn" } : s;
      const url = `${location.origin}/c#${await encodeCard(st)}`;
      try {
        await navigator.clipboard.writeText(url);
        setStatus(SH.copied);
      } catch {
        setLink(url);
        setStatus(SH.manual);
      }
    } catch {
      setStatus(SH.failed);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="panel">
      <h2>{SH.title}</h2>
      <p className="note">{SH.note}</p>
      {own && <p className="note warn">{SH.ownWarn}</p>}
      <div className="acts">
        <button type="button" className="btn solid" disabled={busy} onClick={share}>{SH.get}</button>
        <span className="note" aria-live="polite">{status}</span>
      </div>
      {link && (
        <input type="text" readOnly value={link} aria-label={SH.field} autoFocus
          onFocus={(e) => e.currentTarget.select()} />
      )}
    </div>
  );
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
      setNote(DL.done(fmt));
    } catch (e) {
      setNote(DL.failed(e instanceof Error ? e.message : String(e)));
    }
  };
  const send = async () => {
    try {
      await shareFiles(await buildFiles(itemsFor(s, img, DL.files), "jpg", "card", DL.files.front), DL.shareText(SITE_URL));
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
