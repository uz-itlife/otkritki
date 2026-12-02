"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { render, type CardState } from "@/engine/postcard";
import { decodeCard } from "@/lib/share";
import { imageFor } from "@/lib/cards";
import { useFontsReady } from "@/hooks/useFontsReady";
import { FlipCard } from "@/components/FlipCard";
import { LangSwitch, useT } from "@/i18n";

type Got = { st: CardState; img: HTMLImageElement | null };
type Drawn = { front: string; back: string; port: boolean };

const url = (c: HTMLCanvasElement) => c.toDataURL("image/jpeg", 0.92);

async function open(hash: string): Promise<Got | null> {
  const st = await decodeCard(hash);
  if (!st) return null;
  if (st.src === "own") st.src = "scene"; /* an uploaded picture never travels in a link */
  if (!st.src.startsWith("card:")) return { st, img: null };
  const img = await imageFor(st.src).catch(() => null);
  if (!img) st.src = "scene"; /* the picture was removed from the sets */
  return { st, img };
}

export default function SharedCard() {
  const T = useT();
  const fonts = useFontsReady();
  const [got, setGot] = useState<Got | null | "loading">("loading");
  const [drawn, setDrawn] = useState<Drawn | null>(null);

  /* location.hash exists only in the browser, so it is read after mount, and again if another link is opened in the same tab. */
  useEffect(() => {
    let run = 0;
    const read = () => {
      const id = ++run;
      setDrawn(null);
      setGot("loading");
      open(location.hash).then((g) => { if (id === run) setGot(g); }, () => { if (id === run) setGot(null); });
    };
    read();
    addEventListener("hashchange", read);
    return () => { run = -1; removeEventListener("hashchange", read); };
  }, []);

  useEffect(() => {
    if (!fonts || !got || got === "loading") return;
    const { st, img } = got;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDrawn({ front: url(render.front(st, img)), back: url(render.back(st, img)), port: render.portrait(st, img) });
  }, [fonts, got]);

  const broken = got === null;
  return (
    <div className="wrap">
      <header>
        <h1><Link href="/">{T.editor.title}</Link></h1>
        <LangSwitch />
        <p>{T.shared.title}</p>
      </header>
      <section className="desk shared ym-hide-content">
        {broken ? (
          <p className="note warn" role="alert">{T.shared.broken}</p>
        ) : drawn ? (
          <>
            <FlipCard front={drawn.front} back={drawn.back} portrait={drawn.port} />
            <p className="hint">{T.editor.view.flipHint}</p>
          </>
        ) : (
          <p className="loading">{T.shared.loading}</p>
        )}
        <Link className="btn solid" href="/">{T.shared.make}</Link>
      </section>
    </div>
  );
}
