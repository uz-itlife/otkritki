"use client";

import Link from "next/link";
import { useT } from "@/i18n";
import { SiteHeader } from "@/components/SiteHeader";

export default function CardNotFound() {
  const T = useT();
  return (
    <div className="wrap">
      <SiteHeader />
      <section className="desk shared">
        <h2>{T.shared.missing}</h2>
        <p className="note">{T.shared.missingNote}</p>
        <Link className="btn solid" href="/">{T.shared.make}</Link>
      </section>
    </div>
  );
}
