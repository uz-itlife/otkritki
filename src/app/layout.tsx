import type { Metadata } from "next";
import { ru } from "@/i18n/ru";
import { LangProvider } from "@/i18n";
import { SITE_URL } from "@/lib/site";
import { Footer } from "@/components/Footer";
import { Metrika } from "@/components/Metrika";
import { Suspense } from "react";
import { EB_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";

/* Canvas draws with the fonts' real family names ("Bad Script", "Marck Script"…),
   so they come from Google Fonts as is; next/font would rename them. */
const FONTS =
  "https://fonts.googleapis.com/css2?family=Amatic+SC:wght@700&family=Bad+Script&family=Caveat:wght@500&family=Comforter&family=Great+Vibes&family=Kelly+Slab&family=Kurale&family=Lobster&family=Marck+Script&family=Neucha&family=PT+Sans:wght@400;700&family=PT+Serif:ital,wght@1,700&family=Pacifico&family=Pangolin&family=Ruslan+Display&family=Shantell+Sans&display=swap";

/* Interface faces (not drawn on canvas, so next/font may rename them); both cover Karakalpak and Uzbek letters. */
const display = EB_Garamond({ weight: "400", subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"], variable: "--font-garamond", display: "swap" });
const body = Source_Sans_3({ weight: ["400", "500"], subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"], variable: "--font-source", display: "swap" });

const SITE_TITLE = "Новогодняя почта — открытка за 2 минуты";
const OG_IMAGE = { url: "/og.jpg", width: 1200, height: 630, alt: SITE_TITLE };

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE_URL}`),
  title: { default: SITE_TITLE, template: `%s · ${ru.meta.title}` },
  description: ru.meta.description,
  openGraph: { type: "website", siteName: ru.meta.title, title: SITE_TITLE, description: ru.meta.description, locale: "ru_RU", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: ru.meta.description, images: [OG_IMAGE.url] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body>
        <LangProvider>
          {children}
          <Footer />
        </LangProvider>
        <Suspense><Metrika /></Suspense>
      </body>
    </html>
  );
}
