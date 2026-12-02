"use client";

import Link from "next/link";
import { LangSwitch, useT } from "@/i18n";

export default function CardNotFound() {
  const T = useT();
  return (
    <div className="wrap">
      <header>
        <h1><Link href="/">{T.editor.title}</Link></h1>
        <LangSwitch />
      </header>
      <section className="desk shared">
        <h2>{T.shared.missing}</h2>
        <p className="note">{T.shared.missingNote}</p>
        <Link className="btn solid" href="/">{T.shared.make}</Link>
      </section>
    </div>
  );
}
