"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { render, sanitize, type CardState } from "@/engine/postcard";
import { imageFor } from "@/lib/cards";
import { buildFiles, saveFiles } from "@/lib/download";
import { goal } from "@/lib/metrika";
import { useFontsReady } from "@/hooks/useFontsReady";
import { FlipCard } from "@/components/FlipCard";
import { FixedLang, LangSwitch, useT, type Locale } from "@/i18n";

type Drawn = { front: string; back: string; port: boolean };

/* The uploaded picture comes from Blob storage; crossOrigin keeps the canvas exportable. */
function loadOwn(url: string): Promise<HTMLImageElement | null> {
  return new Promise((res) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = url;
  });
}

async function open(raw: Record<string, unknown>, ownUrl?: string): Promise<{ st: CardState; img: HTMLImageElement | null }> {
  const st = sanitize(raw);
  let img: HTMLImageElement | null = null;
  if (st.src === "own") img = ownUrl ? await loadOwn(ownUrl) : null;
  else if (st.src.startsWith("card:")) img = await imageFor(st.src).catch(() => null);
  if ((st.src === "own" || st.src.startsWith("card:")) && !img) st.src = "scene";
  return { st, img };
}

function View({ state, ownUrl }: { state: Record<string, unknown>; ownUrl?: string }) {
  const T = useT();
  const fonts = useFontsReady();
  const [got, setGot] = useState<{ st: CardState; img: HTMLImageElement | null } | null>(null);
  const [drawn, setDrawn] = useState<Drawn | null>(null);
  const [note, setNote] = useState("");

  useEffect(() => { open(state, ownUrl).then(setGot); }, [state, ownUrl]);
  useEffect(() => {
    if (!fonts || !got) return;
    const url = (c: HTMLCanvasElement) => c.toDataURL("image/jpeg", 0.92);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDrawn({ front: url(render.front(got.st, got.img)), back: url(render.back(got.st, got.img)), port: render.portrait(got.st, got.img) });
  }, [fonts, got]);

  const DL = T.editor.download;
  const download = async () => {
    if (!got) return;
    try {
      await saveFiles(await buildFiles([[DL.files.spread, render.spread(got.st, got.img)]], "jpg", "spread", DL.files.spread));
      goal("download", { what: "spread", format: "jpg" });
    } catch (e) {
      setNote(DL.failed(e instanceof Error ? e.message : String(e)));
    }
  };
  const send = async () => {
    const url = location.href;
    if (navigator.share) {
      await navigator.share({ url, text: T.share.titleTail }).then(() => goal("share", { what: "link" }), () => {});
      return;
    }
    try { await navigator.clipboard.writeText(url); setNote(T.editor.share.copied); } catch { setNote(url); }
  };

  return (
    <div className="wrap">
      <header>
        <h1><Link href="/">{T.editor.title}</Link></h1>
        <LangSwitch />
        <p>{T.shared.title}</p>
      </header>
      <section className="desk shared ym-hide-content">
        {drawn ? (
          <>
            <FlipCard front={drawn.front} back={drawn.back} portrait={drawn.port} />
            <p className="hint">{T.editor.view.flipHint}</p>
          </>
        ) : (
          <p className="loading">{T.shared.loading}</p>
        )}
        <div className="acts">
          <button type="button" className="btn" disabled={!drawn} onClick={download}>{DL.title}</button>
          <button type="button" className="btn" onClick={send}>{DL.send}</button>
          <Link className="btn solid" href="/">{T.shared.make}</Link>
        </div>
        {note && <p className="note" aria-live="polite">{note}</p>}
      </section>
    </div>
  );
}

export default function StoredCard({ lang, state, ownUrl }: { lang: Locale; state: Record<string, unknown>; ownUrl?: string }) {
  useEffect(() => goal("link_open", { lang }), [lang]);
  return (
    <FixedLang lang={lang}>
      <View state={state} ownUrl={ownUrl} />
    </FixedLang>
  );
}
