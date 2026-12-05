"use client";

import { useEffect, useRef } from "react";
import { BACKS, render } from "@/engine/postcard";
import { goal } from "@/lib/metrika";
import { useT } from "@/i18n";
import type { CardState } from "@/engine/postcard";
import type { Patch } from "./controls";

const TW = 240, TH = 172;
/* Thumbnails show sample text, not the user's, so each one is drawn once per page load. */
const cache = new Map<string, HTMLCanvasElement>();
let queue: Promise<void> = Promise.resolve();

function thumb(id: string): Promise<HTMLCanvasElement> {
  const hit = cache.get(id);
  if (hit) return Promise.resolve(hit);
  // One render per frame so the editor stays responsive while the grid fills in.
  const job = queue.then(() => new Promise<HTMLCanvasElement>((done) => requestAnimationFrame(() => {
    const c = document.createElement("canvas");
    c.width = TW; c.height = TH;
    render.backThumb({}, c, id);
    cache.set(id, c);
    done(c);
  })));
  queue = job.then(() => undefined, () => undefined);
  return job;
}

function BackButton({ id, name, aria, pressed, ready, onPick }: { id: string; name: string; aria: string; pressed: boolean; ready: boolean; onPick: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ready) return;
    let live = true;
    thumb(id).then((c) => { if (live && ref.current) ref.current.getContext("2d")?.drawImage(c, 0, 0); });
    return () => { live = false; };
  }, [id, ready]);
  return (
    <button type="button" title={name} aria-label={aria + name} aria-pressed={pressed} onClick={onPick}>
      <canvas ref={ref} width={TW} height={TH} />
      <span>{name}</span>
    </button>
  );
}

export function BackPicker({ s, patch, ready }: { s: CardState; patch: Patch; ready: boolean }) {
  const B = useT().editor.backs;
  const pick = (id: string, ink?: string) => {
    patch(ink ? { back: id, ink } : { back: id });
    goal("back_style", { style: id });
  };
  return (
    <div className="backs">
      {BACKS.map((b) => (
        <BackButton key={b.id} id={b.id} name={B.names[b.id] ?? b.n} aria={B.aria} pressed={s.back === b.id} ready={ready} onPick={() => pick(b.id, b.ink)} />
      ))}
    </div>
  );
}
