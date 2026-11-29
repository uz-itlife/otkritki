import type { Metadata } from "next";
import SharedCard from "@/components/SharedCard";
import { ru } from "@/i18n/ru";

/* The card itself is in the #hash, which never reaches the server: the page is static. */
export const metadata: Metadata = { title: ru.shared.pageTitle, robots: { index: false } };

export default function SharedPage() {
  return <SharedCard />;
}
