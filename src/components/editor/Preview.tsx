"use client";

import { useEffect, useMemo, useState } from "react";
import { render, type CardState } from "@/engine/postcard";
import { FlipCard } from "@/components/FlipCard";
import { useT } from "@/i18n";

const url = (c: HTMLCanvasElement) => c.toDataURL("image/jpeg", 0.92);

type Views =
  | { tab: "front" | "back"; one: string }
  | { tab: "nb"; pages: string[] }
  | { tab: "full"; front: string; back: string; spread: string; port: boolean };

function draw(s: CardState, img: HTMLImageElement | null): Views {
  if (s.tab === "front") return { tab: "front", one: url(render.front(s, img)) };
  if (s.tab === "back") return { tab: "back", one: url(render.back(s, img)) };
  if (s.tab === "nb") return { tab: "nb", pages: render.notebook(s, img).map(url) };
  return {
    tab: "full",
    front: url(render.front(s, img)),
    back: url(render.back(s, img)),
    spread: url(render.spread(s, img)),
    port: render.portrait(s, img),
  };
}

/** Redraws ~140 ms after the last change, so typing stays smooth. */
export function Preview({ s, img, enabled }: { s: CardState; img: HTMLImageElement | null; enabled: boolean }) {
  const E = useT().editor;
  const [views, setViews] = useState<Views | null>(null);
  /* Fields that don't change the picture must not trigger a redraw. */
  const key = useMemo(() => JSON.stringify({ ...s, dlWhat: "", picCat: "" }), [s]);
  useEffect(() => {
    if (!enabled) return;
    const st = JSON.parse(key) as CardState;
    const t = setTimeout(() => setViews(draw(st, img)), 140);
    return () => clearTimeout(t);
  }, [key, img, enabled]);

  if (!views) return <div className="view"><p className="loading">{E.loadingFonts}</p></div>;
  return (
    <div className="view" aria-live="polite">
      <Body v={views} />
      <p className="hint">{E.view.saveHint}</p>
    </div>
  );
}

/* eslint-disable @next/next/no-img-element -- canvas output as data URLs, next/image adds nothing here */
function Body({ v }: { v: Views }) {
  const V = useT().editor.view;
  switch (v.tab) {
    case "front":
    case "back":
      return <img className="sheet" src={v.one} alt={v.tab === "front" ? V.front : V.back} />;
    case "nb":
      return <>{v.pages.map((p, i) => <img key={i} className="sheet nb" src={p} alt={V.nb(i + 1)} />)}</>;
    case "full":
      return (
        <>
          <FlipCard front={v.front} back={v.back} portrait={v.port} />
          <p className="hint">{V.flipHint}</p>
          <img className="spread" src={v.spread} alt={V.spread} />
        </>
      );
  }
}
