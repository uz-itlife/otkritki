"use client";

import Link from "next/link";
import { useT } from "@/i18n";

export function Footer() {
  const F = useT().footer;
  return (
    <footer className="foot">
      <p>
        {F.stats} <Link href="/privacy">{F.more}</Link>
      </p>
      <p><Link href="/help">{F.help}</Link></p>
    </footer>
  );
}
