"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { render, STAMPS, type CardState } from "@/engine/postcard";
import { useT } from "@/i18n";

export type Patch = (p: Partial<CardState>) => void;
type KeysOf<T> = { [K in keyof CardState]: CardState[K] extends T ? K : never }[keyof CardState];

/* Personal fields: Yandex Metrika neither records their text nor keystrokes. */
const PRIVATE = new Set<keyof CardState>(["text", "signPrefix", "sign", "to", "addr", "zip", "nbTitle", "nbDate", "title"]);
const hide = (k: keyof CardState, cls?: string) => [cls, PRIVATE.has(k) ? "ym-hide-content ym-disable-keys" : ""].filter(Boolean).join(" ") || undefined;

interface Base<K> { k: K; label: ReactNode; s: CardState; patch: Patch }

export function Text({ k, label, s, patch, ...rest }: Base<KeysOf<string>> & { placeholder?: string; list?: string; maxLength?: number; inputMode?: "numeric" }) {
  return (
    <label>
      {label}
      <input type="text" className={hide(k)} value={s[k]} onChange={(e) => patch({ [k]: e.target.value })} {...rest} />
    </label>
  );
}

export function Area({ k, label, s, patch, className, placeholder, onEdit }: Base<KeysOf<string>> & { className?: string; placeholder?: string; onEdit?: () => Partial<CardState> }) {
  return (
    <label>
      {label}
      <textarea className={hide(k, className)} placeholder={placeholder} value={s[k]}
        onChange={(e) => patch({ [k]: e.target.value, ...onEdit?.() })} />
    </label>
  );
}

export function Sel({ k, label, s, patch, opts }: Base<KeysOf<string>> & { opts: readonly (readonly [string, string])[] | readonly string[] }) {
  return (
    <label>
      {label}
      <select value={s[k]} onChange={(e) => patch({ [k]: e.target.value } as Partial<CardState>)}>
        {opts.map((o) => {
          const [v, n] = typeof o === "string" ? [o, o] : o;
          return <option key={v} value={v}>{n}</option>;
        })}
      </select>
    </label>
  );
}

export function Range({ k, label, s, patch, min, max, step }: Base<KeysOf<number>> & { min: number; max: number; step?: number }) {
  return (
    <label>
      {label}
      <input type="range" min={min} max={max} step={step} value={s[k]} onChange={(e) => patch({ [k]: +e.target.value })} />
    </label>
  );
}

export function Check({ k, label, s, patch }: Base<KeysOf<boolean>>) {
  return (
    <label className="check">
      <input type="checkbox" checked={s[k]} onChange={(e) => patch({ [k]: e.target.checked })} /> {label}
    </label>
  );
}

const swatchBg = (v: string) =>
  v === "gold" ? "linear-gradient(135deg,#a87a1c,#ffe08a,#b8860b)"
    : v === "silver" ? "linear-gradient(135deg,#7c8895,#f4f7fa,#8a96a3)" : v;

export function Swatches({ label, list, value, onPick }: { label: string; list: [string, string][]; value: string; onPick: (v: string) => void }) {
  return (
    <div className="group">
      <span className="group-label">{label}</span>
      <div className="sw">
        {list.map(([v, n]) => (
          <button key={v} type="button" title={n} aria-label={n} aria-pressed={v === value}
            style={{ background: swatchBg(v) }} onClick={() => onPick(v)} />
        ))}
      </div>
    </div>
  );
}

function StampButton({ idx, label, pressed, ready, onPick }: { idx: number; label: string; pressed: boolean; ready: boolean; onPick: () => void }) {
  const E = useT().editor;
  const name = E.names.stamps[idx] ?? STAMPS[idx].n;
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ready && ref.current) render.stampThumb({ stampLabel: label }, ref.current, idx);
  }, [idx, label, ready]);
  return (
    <button type="button" title={name} aria-label={E.address.stampAria + name} aria-pressed={pressed} onClick={onPick}>
      <canvas ref={ref} width={108} height={160} />
    </button>
  );
}

export function Stamps({ s, patch, ready }: { s: CardState; patch: Patch; ready: boolean }) {
  const t = useT();
  return (
    <div className="group">
      <span className="group-label">{t.editor.address.stamp}</span>
      <div className="stamps">
        {STAMPS.map((_, i) => (
          <StampButton key={i} idx={i} label={s.stampLabel} pressed={s.stamp === i} ready={ready} onPick={() => patch({ stamp: i })} />
        ))}
      </div>
    </div>
  );
}
