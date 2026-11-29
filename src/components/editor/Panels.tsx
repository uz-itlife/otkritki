"use client";

import { useEffect, useState } from "react";
import { render, type CardState } from "@/engine/postcard";
import { canRecord, recordFlip } from "@/lib/video";
import { exportFiles, saveBlob, type Format, type PdfKind } from "@/lib/download";
import { encodeCard } from "@/lib/share";
import { useT } from "@/i18n";
import { Sel, type Patch } from "./controls";

type Img = HTMLImageElement | null;

export function VideoPanel({ s, img }: { s: CardState; img: Img }) {
  const VD = useT().editor.video;
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [video, setVideo] = useState<{ blob: Blob; ext: string; url: string } | null>(null);
  useEffect(() => () => { if (video) URL.revokeObjectURL(video.url); }, [video]);

  const record = async () => {
    if (!canRecord()) { setStatus(VD.unsupported); return; }
    setBusy(true);
    setStatus(VD.recording);
    try {
      const { blob, ext } = await recordFlip(s, img);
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
        {video && <button type="button" className="btn" onClick={() => saveBlob(video.blob, `otkrytka.${video.ext}`)}>{VD.download}</button>}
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

function itemsFor(s: CardState, img: Img): [string, HTMLCanvasElement][] {
  switch (s.dlWhat) {
    case "front": return [["otkrytka-licevaya", render.front(s, img)]];
    case "back": return [["otkrytka-oborot", render.back(s, img)]];
    case "both": return [["otkrytka-licevaya", render.front(s, img)], ["otkrytka-oborot", render.back(s, img)]];
    case "spread": return [["otkrytka-razvorot", render.spread(s, img)]];
    default: return render.notebook(s, img).map((c, i) => [`otkrytka-tetrad-${i + 1}`, c]);
  }
}

export function DownloadPanel({ s, img, patch }: { s: CardState; img: Img; patch: Patch }) {
  const DL = useT().editor.download;
  const [note, setNote] = useState<string | null>(null);
  const go = async (fmt: Format) => {
    const kind: PdfKind = s.dlWhat === "spread" ? "spread" : s.dlWhat === "nb" ? "notebook" : "card";
    try {
      await exportFiles(itemsFor(s, img), fmt, kind, `otkrytka-${s.dlWhat}`);
      setNote(DL.done(fmt));
    } catch (e) {
      setNote(DL.failed(e instanceof Error ? e.message : String(e)));
    }
  };
  return (
    <div className="panel">
      <h2>{DL.title}</h2>
      <Sel k="dlWhat" label={DL.what} opts={DL.whatOpts} s={s} patch={patch} />
      <div className="acts">
        {(["png", "jpg", "jfif", "pdf"] as const).map((f) => (
          <button key={f} type="button" className="btn" onClick={() => go(f)}>{f.toUpperCase()}</button>
        ))}
      </div>
      <p className="note" aria-live="polite">{note ?? DL.note}</p>
    </div>
  );
}
