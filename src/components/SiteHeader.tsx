"use client";

import Link from "next/link";
import { LangSwitch, useT } from "@/i18n";

/** The wordmark, the help link (editor only) and the language switch over an ink rule; the lead sits under it. */
export function SiteHeader({ lead, help = false }: { lead?: string; help?: boolean }) {
  const T = useT();
  return (
    <>
      <header className="top">
        <h1><Link href="/">{T.editor.title}</Link></h1>
        <div className="top-tools">
          {help && <Link className="help-link" href="/help">{T.footer.help}</Link>}
          <LangSwitch />
        </div>
      </header>
      {lead && <p className="lead">{lead}</p>}
    </>
  );
}
