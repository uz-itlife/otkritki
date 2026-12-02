"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { ru, type Dict } from "./ru";
import { uzc } from "./uzc";
import { uzl } from "./uzl";
import { kaac } from "./kaac";
import { kaal } from "./kaal";
import { goal } from "@/lib/metrika";

/* Same ids as the greeting languages in the engine's LANGS. */
export const LOCALES = [
  { id: "ru", name: "Русский", html: "ru", dict: ru },
  { id: "uzc", name: "Ўзбекча (кирилл)", html: "uz-Cyrl", dict: uzc },
  { id: "uzl", name: "O‘zbekcha (lotin)", html: "uz-Latn", dict: uzl },
  { id: "kaac", name: "Қарақалпақша (кирилл)", html: "kaa-Cyrl", dict: kaac },
  { id: "kaal", name: "Qaraqalpaqsha (latın)", html: "kaa-Latn", dict: kaal },
] as const;
export type Locale = (typeof LOCALES)[number]["id"];

const KEY = "otkritki:lang";
const find = (id: string | null) => LOCALES.find((l) => l.id === id);
const Ctx = createContext<{ lang: Locale; setLang: (l: Locale) => void }>({ lang: "ru", setLang: () => {} });

/* ponytail: language lives in localStorage, so the first paint is Russian; move to /[lang] routes if search engines must index the other languages. */
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>("ru");
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch { /* storage blocked */ }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (find(saved)) setLangState(saved as Locale);
  }, []);
  useEffect(() => { if (!document.documentElement.dataset.fixedLang) document.documentElement.lang = find(lang)!.html; }, [lang]);
  const setLang = useCallback((l: Locale) => {
    setLangState(l);
    try { localStorage.setItem(KEY, l); } catch { /* storage blocked */ }
  }, []);
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

/** A page in a set language (a stored card opens in its own language); the switch still works, but isn't saved. */
export function FixedLang({ lang: start, children }: { lang: Locale; children: ReactNode }) {
  const [lang, setLang] = useState<Locale>(start);
  /* Set before the outer LangProvider's effect, which then leaves <html lang> alone. */
  useEffect(() => {
    const h = document.documentElement;
    h.dataset.fixedLang = "1";
    h.lang = find(lang)!.html;
    return () => { delete h.dataset.fixedLang; };
  }, [lang]);
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
export const useT = (): Dict => find(useContext(Ctx).lang)!.dict;

export function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <label className="lang">
      <span className="sr">{useT().lang}</span>
      <select value={lang} onChange={(e) => { setLang(e.target.value as Locale); goal("ui_lang", { lang: e.target.value }); }}>
        {LOCALES.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
      </select>
    </label>
  );
}
