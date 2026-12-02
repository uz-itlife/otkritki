"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { DEFAULTS, sanitize, type CardState, type Tab } from "@/engine/postcard";
import { imageFor, loadManifest, type Manifest } from "@/lib/cards";
import { useFontsReady } from "@/hooks/useFontsReady";
import { LangSwitch, useT } from "@/i18n";
import { EditorForm } from "./editor/Form";
import { Preview } from "./editor/Preview";
import { DownloadPanel, SharePanel, VideoPanel } from "./editor/Panels";

const TABS: Tab[] = ["front", "back", "full", "nb"];
const STORAGE_KEY = "otkritki:card:1";
const DL_FOR_TAB: Record<Tab, string> = { front: "front", back: "back", full: "both", nb: "nb" };

function readSaved(): CardState {
  let raw: unknown = null;
  try { raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null"); } catch { /* broken or blocked storage */ }
  const st = sanitize(raw);
  /* An uploaded picture lives only in memory, so it can't come back after a reload. */
  if (st.src === "own") st.src = "scene";
  if (st.picCat === "own") st.picCat = "drawn";
  return st;
}

export default function Editor() {
  const D = useT();
  const E = D.editor;
  const fonts = useFontsReady();
  const [s, setS] = useState<CardState>(DEFAULTS);
  const [loaded, setLoaded] = useState(false);
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [manifestError, setManifestError] = useState(false);
  const [own, setOwn] = useState<HTMLImageElement | null>(null);
  const [card, setCard] = useState<{ src: string; img: HTMLImageElement | null } | null>(null);

  const patch = useCallback((p: Partial<CardState>) => setS((prev) => ({ ...prev, ...p })), []);

  /* localStorage is read only after mount: the server render must match the first client render. */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setS(readSaved());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* storage full or blocked */ }
  }, [s, loaded]);

  useEffect(() => {
    loadManifest().then(setManifest, () => setManifestError(true));
  }, []);

  /* The full picture is fetched only once it is picked. */
  useEffect(() => {
    if (!loaded || !s.src.startsWith("card:")) return;
    let alive = true;
    const src = s.src;
    imageFor(src).then(
      (img) => {
        if (!alive) return;
        if (img) setCard({ src, img });
        else patch({ src: "scene" }); /* the picture was removed from the sets */
      },
      () => { if (alive) setCard({ src, img: null }); },
    );
    return () => { alive = false; };
  }, [s.src, loaded, patch]);

  const isCard = s.src.startsWith("card:");
  const img = s.src === "own" ? own : isCard && card?.src === s.src ? card.img : null;
  const imgReady = !isCard || card?.src === s.src;
  const ready = fonts && loaded;

  return (
    <div className="wrap">
      <header>
        <h1><Link href="/">{E.title}</Link></h1>
        <Link className="help-link" href="/help">{D.footer.help}</Link>
        <LangSwitch />
        <p>{E.lead}</p>
      </header>

      <div className="tabs" role="tablist">
        {TABS.map((id) => (
          <button key={id} type="button" role="tab" aria-selected={s.tab === id}
            onClick={() => patch({ tab: id, dlWhat: DL_FOR_TAB[id] })}>{E.tabs[id]}</button>
        ))}
      </div>

      <div className="main">
        <EditorForm s={s} patch={patch} ready={ready} manifest={manifest} manifestError={manifestError} own={own} setOwn={setOwn} />
        <section className="desk">
          <Preview s={s} img={img} enabled={ready && imgReady} />
          {s.tab === "full" && <SharePanel s={s} img={img} />}
          {s.tab === "full" && <VideoPanel s={s} img={img} />}
          <DownloadPanel s={s} img={img} patch={patch} />
        </section>
      </div>
    </div>
  );
}
