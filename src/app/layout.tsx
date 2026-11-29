import type { Metadata } from "next";
import { ru } from "@/i18n/ru";
import { LangProvider } from "@/i18n";
import "./globals.css";

/* Canvas draws with the fonts' real family names ("Bad Script", "Marck Script"…),
   so they come from Google Fonts as is; next/font would rename them. */
const FONTS =
  "https://fonts.googleapis.com/css2?family=Amatic+SC:wght@700&family=Bad+Script&family=Caveat:wght@500&family=Comforter&family=Great+Vibes&family=Kelly+Slab&family=Kurale&family=Lobster&family=Marck+Script&family=Neucha&family=PT+Sans:wght@400;700&family=PT+Serif:ital,wght@1,700&family=Pacifico&family=Pangolin&family=Ruslan+Display&family=Shantell+Sans&display=swap";

export const metadata: Metadata = {
  title: { default: ru.meta.title, template: `%s · ${ru.meta.title}` },
  description: ru.meta.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body><LangProvider>{children}</LangProvider></body>
    </html>
  );
}
