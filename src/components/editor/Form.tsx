"use client";

import { HANDS, INKS, LANGS, NIGHT_INKS, TCOLORS, type CardState, type Tab } from "@/engine/postcard";
import type { Manifest } from "@/lib/cards";
import { goal } from "@/lib/metrika";
import { useT } from "@/i18n";
import { Area, Check, Range, Sel, Stamps, Swatches, Text, type Patch } from "./controls";
import { BackPicker } from "./BackPicker";
import { PicturePicker } from "./PicturePicker";

const shown = (tab: Tab, ...tabs: Tab[]) => !tabs.includes(tab);
const presetLabel = (t: string) => { const first = t.split("\n")[0]; return first.length > 42 ? first.slice(0, 40) + "…" : first; };

interface Props {
  s: CardState;
  patch: Patch;
  ready: boolean;
  manifest: Manifest | null;
  manifestError: boolean;
  own: HTMLImageElement | null;
  setOwn: (im: HTMLImageElement | null) => void;
}

export function EditorForm(props: Props) {
  const { s, patch, ready } = props;
  const E = useT().editor;
  const N = E.names;
  const f = { s, patch };

  const pickPreset = (v: string) => {
    if (v === "custom") return patch({ preset: v });
    const [l, i] = v.split(":");
    const text = LANGS.find((z) => z.id === l)?.items[+i];
    patch(text === undefined ? { preset: "custom" } : { preset: v, text });
    if (text !== undefined) goal("preset", { lang: l, n: +i });
  };

  return (
    <form autoComplete="off" onSubmit={(e) => e.preventDefault()}>
      <fieldset>
        <legend>{E.greeting.legend}</legend>
        <label>
          {E.greeting.preset}
          <select value={s.preset} onChange={(e) => pickPreset(e.target.value)}>
            <option value="custom">{E.greeting.custom}</option>
            {LANGS.map((l) => (
              <optgroup key={l.id} label={l.label}>
                {l.items.map((t, i) => <option key={i} value={`${l.id}:${i}`}>{presetLabel(t)}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <Area k="text" label={E.greeting.text} {...f} onEdit={() => ({ preset: "custom" })} />
        <div className="row">
          <Text k="signPrefix" label={E.greeting.signPrefix} list="prefixes" placeholder={E.greeting.signPrefixPh} {...f} />
          <Text k="sign" label={E.greeting.sign} {...f} />
        </div>
        <datalist id="prefixes">
          {E.greeting.prefixes.map((p) => <option key={p} value={p} />)}
        </datalist>
        <div className="row">
          <Sel k="signAlign" label={E.greeting.signAlign} opts={E.greeting.signAlignOpts} {...f} />
          <Check k="heart" label={E.greeting.heart} {...f} />
        </div>
      </fieldset>

      <fieldset hidden={shown(s.tab, "back", "full")}>
        <hr />
        <legend>{E.backs.legend}</legend>
        <BackPicker s={s} patch={patch} ready={ready} />
      </fieldset>

      <fieldset hidden={shown(s.tab, "back", "full")}>
        <hr />
        <legend>{E.address.legend}</legend>
        <Text k="to" label={E.address.to} {...f} />
        <Area k="addr" label={E.address.addr} className="short" placeholder={E.address.addrPh} {...f} />
        <Text k="zip" label={E.address.zip} inputMode="numeric" maxLength={6} placeholder={E.address.zipPh} {...f} />
        {s.back === "letter" && <p className="note">{E.address.noAddr}</p>}
        <Stamps s={s} patch={patch} ready={ready} />
        <Sel k="stampLabel" label={E.address.stampLabel} opts={E.address.stampLabels} {...f} />
        <div className="row">
          <Check k="postmark" label={E.address.postmark} {...f} />
          <Text k="pmDate" label={E.address.pmDate} {...f} />
        </div>
      </fieldset>

      <fieldset hidden={shown(s.tab, "front", "full")}>
        <hr />
        <legend>{E.front.legend}</legend>
        <PicturePicker {...props} />
        <Sel k="orient" label={E.front.orient} opts={E.front.orientOpts} {...f} />
        <Text k="title" label={E.front.title} {...f} />
        <div className="row">
          <Sel k="titleFont" label={E.front.titleFont} opts={E.front.titleFonts} {...f} />
          <Sel k="titlePos" label={E.front.titlePos} opts={E.front.titlePosOpts} {...f} />
        </div>
        <div className="row">
          <Sel k="titleArc" label={E.front.titleArc} opts={E.front.titleArcOpts} {...f} />
          <Sel k="outline" label={E.front.outline} opts={E.front.outlineOpts} {...f} />
        </div>
        <Range k="titleSize" label={E.front.titleSize} min={50} max={160} step={2} {...f} />
        <Swatches label={E.front.titleColor} list={TCOLORS.map(([v, n]) => [v, N.tcolors[v] ?? n])} value={s.titleColor} onPick={(v) => patch({ titleColor: v })} />
        <Sel k="frame" label={E.front.frame} opts={E.front.frameOpts} {...f} />
      </fieldset>

      <fieldset hidden={shown(s.tab, "full")}>
        <hr />
        <legend>{E.spread.legend}</legend>
        <div className="row">
          <Sel k="layout" label={E.spread.layout} opts={E.spread.layoutOpts} {...f} />
          <Sel k="deskBg" label={E.spread.deskBg} opts={E.spread.deskBgOpts} {...f} />
        </div>
      </fieldset>

      <fieldset hidden={shown(s.tab, "nb")}>
        <hr />
        <legend>{E.notebook.legend}</legend>
        <div className="row">
          <Text k="nbTitle" label={E.notebook.title} {...f} />
          <Text k="nbDate" label={E.notebook.date} {...f} />
        </div>
        <Sel k="nbRule" label={E.notebook.rule} opts={E.notebook.ruleOpts} {...f} />
      </fieldset>

      <fieldset>
        <hr />
        <legend>{E.paper.legend}</legend>
        <Sel k="tone" label={E.paper.tone} opts={E.paper.toneOpts} {...f} />
        <div className="row">
          <Range k="grain" label={E.paper.grain} min={0} max={100} {...f} />
          <Range k="aging" label={E.paper.aging} min={0} max={100} {...f} />
        </div>
        <Check k="worn" label={E.paper.worn} {...f} />
        <Check k="siteMark" label={E.paper.siteMark} {...f} />
      </fieldset>

      <fieldset>
        <hr />
        <legend>{E.hand.legend}</legend>
        <Sel k="font" label={E.hand.font} opts={HANDS.map((h) => [h.f, N.hands[h.f] ?? h.n] as const)} {...f} />
        <Range k="hand" label={E.hand.size} min={75} max={130} {...f} />
        <Swatches label={E.hand.ink} list={(s.back === "night" ? [...INKS, ...NIGHT_INKS] : INKS).map(([v, n]) => [v, N.inks[v] ?? n])} value={s.ink} onPick={(v) => patch({ ink: v })} />
        <button type="button" className="btn" onClick={() => patch({ seed: (s.seed * 7 + 13) % 9973 })}>{E.hand.reseed}</button>
      </fieldset>
    </form>
  );
}
