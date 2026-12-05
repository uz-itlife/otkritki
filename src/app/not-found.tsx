"use client";

import Link from "next/link";
import { useT } from "@/i18n";
import { SiteHeader } from "@/components/SiteHeader";

/** Any address the site does not have. */
export default function NotFound() {
  const T = useT();
  return (
    <div className="wrap">
      <SiteHeader />
      <section className="lost">
        <h2>{T.shared.pageMissing}</h2>
        <p className="note">{T.shared.pageMissingNote}</p>
        <Link className="btn solid" href="/">{T.help.make}</Link>
      </section>
    </div>
  );
}
