import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import StoredCard from "@/components/StoredCard";
import { cardTitle, describe, OG_LOCALE, type LangId } from "@/lib/cardMeta";
import { previewUrl, readCard } from "@/lib/cardStore";
import { ru } from "@/i18n/ru";
import { uzc } from "@/i18n/uzc";
import { uzl } from "@/i18n/uzl";
import { kaac } from "@/i18n/kaac";
import { kaal } from "@/i18n/kaal";

const DICTS = { ru, uzc, uzl, kaac, kaal } as const;
type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const card = await readCard(id);
  if (!card) return { title: ru.shared.missing, robots: { index: false } };
  const D = DICTS[card.lang as LangId];
  const st = card.state as { sign?: unknown; text?: unknown };
  const title = cardTitle(typeof st.sign === "string" ? st.sign : "", D.share.titleTail);
  const description = describe(typeof st.text === "string" ? st.text : "");
  const image = { url: previewUrl(id), width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title },
    description,
    robots: { index: false },
    openGraph: { type: "website", title, description, locale: OG_LOCALE[card.lang], images: [image], url: `/c/${id}` },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

async function Card({ params }: Props) {
  const { id } = await params;
  const card = await readCard(id);
  if (!card) notFound();
  return <StoredCard lang={card.lang} state={card.state} ownUrl={card.ownUrl} />;
}

export default function StoredCardPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="wrap"><p className="loading">{ru.shared.loading}</p></div>}>
      <Card params={params} />
    </Suspense>
  );
}
