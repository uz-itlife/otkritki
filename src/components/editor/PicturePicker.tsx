"use client";

import { useEffect, useRef, useState } from "react";
import { DEFAULTS, mk, render, type CardState } from "@/engine/postcard";
import { findCard, type Manifest } from "@/lib/cards";
import { goal } from "@/lib/metrika";
import { useT } from "@/i18n";
import { ru } from "@/i18n/ru";
import type { Patch } from "./controls";

const SCENE_IDS = ru.editor.front.scenes.map(([id]) => id);

interface Props {
  s: CardState;
  patch: Patch;
  ready: boolean;
  manifest: Manifest | null;
  manifestError: boolean;
  own: HTMLImageElement | null;
  setOwn: (im: HTMLImageElement | null) => void;
}
interface Pic { key: string; name: string; src?: string }

/** Drawn scenes are previewed once, after the fonts are in. */
function useSceneThumbs(ready: boolean): Record<string, string> {
  const [thumbs, setThumbs] = useState<Record<string, string>>({});
  useEffect(() => {
    if (!ready) return;
    const id = requestAnimationFrame(() => {
      const out: Record<string, string> = {};
      for (const scene of SCENE_IDS) {
        const c = render.front({ ...DEFAULTS, scene, title: "", frame: "none", orient: "land" }, null);
        const t = mk(300, 215);
        t.getContext("2d")!.drawImage(c, 0, 0, 300, 215);
        out[scene] = t.toDataURL("image/jpeg", 0.8);
      }
      setThumbs(out);
    });
    return () => cancelAnimationFrame(id);
  }, [ready]);
  return thumbs;
}

export function PicturePicker({ s, patch, ready, manifest, manifestError, own, setOwn }: Props) {
  const T = useT().editor.front;
  const thumbs = useSceneThumbs(ready);
  const file = useRef<HTMLInputElement>(null);
  const keepTitle = () => (s.title.trim() ? s.title : DEFAULTS.title);

  let list: Pic[] = [];
  if (s.picCat === "drawn") list = T.scenes.map(([id, n]) => ({ key: "scene:" + id, name: n, src: thumbs[id] }));
  else if (s.picCat === "own") list = own ? [{ key: "own", name: T.ownName, src: own.src }] : [];
  else list = (manifest?.[s.picCat] ?? []).map((it) => ({ key: "card:" + it.id, name: it.name, src: it.thumb }));
  const current = s.src === "scene" ? "scene:" + s.scene : s.src;

  const pick = (key: string) => {
    goal("picture", key.startsWith("scene:") ? { set: "drawn", id: key.slice(6) } : key === "own" ? { set: "own", id: "own" } : { set: s.picCat, id: key.slice(5) });
    if (key.startsWith("scene:")) patch({ scene: key.slice(6), src: "scene", title: keepTitle() });
    else if (key === "own") patch({ src: "own" });
    else {
      const it = manifest && findCard(manifest, key.slice(5));
      patch({ src: key, title: it?.text ? "" : keepTitle() });
    }
  };

  const upload = (f: File | undefined) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => { setOwn(im); patch({ src: "own", picCat: "own" }); goal("picture", { set: "own", id: "own" }); };
      im.src = String(r.result);
    };
    r.readAsDataURL(f);
  };

  const clearOwn = () => {
    setOwn(null);
    if (file.current) file.current.value = "";
    if (s.src === "own") patch({ src: "scene", title: keepTitle() });
  };

  const loadingSet = s.picCat !== "drawn" && s.picCat !== "own" && !manifest;

  return (
    <div className="group" style={{ gap: 8 }}>
      <span className="group-label">{T.picture}</span>
      <div className="cats">
        {(Object.entries(T.cats) as [CardState["picCat"], string][]).map(([id, n]) => (
          <button key={id} type="button" aria-pressed={s.picCat === id} onClick={() => patch({ picCat: id })}>{n}</button>
        ))}
      </div>
      <div className="pics">
        {list.map((it) => (
          <button key={it.key} type="button" title={it.name} aria-label={it.name} aria-pressed={current === it.key} onClick={() => pick(it.key)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {it.src && <img src={it.src} alt="" loading="lazy" />}
          </button>
        ))}
      </div>
      {loadingSet && manifestError && <p className="note">{T.manifestError}</p>}
      {!loadingSet && list.length === 0 && s.picCat !== "own" && <p className="note">{T.empty}</p>}
      <div className="group" style={{ gap: 8 }} hidden={s.picCat !== "own"}>
        <label>
          {T.upload}
          <input ref={file} type="file" accept="image/*" onChange={(e) => upload(e.target.files?.[0])} />
        </label>
        {own && <button type="button" className="btn" onClick={clearOwn}>{T.clearOwn}</button>}
      </div>
    </div>
  );
}
