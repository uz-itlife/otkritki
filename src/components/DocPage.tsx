"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { goal } from "@/lib/metrika";
import { LangSwitch, useT } from "@/i18n";
import type { Block } from "@/i18n/ru";

/* The privacy text's date: change it together with the text. */
const UPDATED = "02.12.2026";

const TOKEN = /(\*\*[^*]+\*\*|https?:\/\/[^\s]*[^\s.,;)]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/;

/** **bold**, links and e-mails inside one line of text. */
function Inline({ text }: { text: string }) {
  return text.split(TOKEN).map((p, i) =>
    i % 2 === 0 ? p
      : p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong>
        : <a key={i} href={p.startsWith("http") ? p : `mailto:${p}`}>{p}</a>);
}

const Items = ({ items }: { items: readonly string[] }) => items.map((t, i) => <li key={i}><Inline text={t} /></li>);

function Body({ blocks }: { blocks: readonly Block[] }) {
  return blocks.map((b, i) =>
    typeof b === "string" ? <p key={i}><Inline text={b} /></p>
      : "ol" in b ? <ol key={i}><Items items={b.ol} /></ol>
        : <ul key={i}><Items items={b} /></ul>);
}

function Shell({ title, children }: { title: string; children: ReactNode }) {
  const T = useT();
  return (
    <div className="wrap">
      <header>
        <h1><Link href="/">{T.editor.title}</Link></h1>
        <LangSwitch />
      </header>
      <article className="doc">
        <h2>{title}</h2>
        {children}
      </article>
    </div>
  );
}

export function HelpPage() {
  const H = useT().help;
  useEffect(() => goal("help_open"), []);
  return (
    <Shell title={H.title}>
      <nav aria-label={H.toc}>
        <ul>{H.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.h}</a></li>)}</ul>
      </nav>
      {H.sections.map((s) => (
        <section key={s.id} id={s.id}>
          <h3>{s.h}</h3>
          <Body blocks={s.body} />
        </section>
      ))}
      <p><Link className="btn solid" href="/">{H.make}</Link></p>
    </Shell>
  );
}

export function PrivacyPage() {
  const P = useT().privacy;
  return (
    <Shell title={P.title}>
      <Body blocks={P.body} />
      <p className="note">{P.updated}: {UPDATED}</p>
    </Shell>
  );
}
