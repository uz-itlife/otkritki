import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  /* Link-preview bots that read only the first HTML: metadata must not be streamed to them.
     Next's default list misses Telegram. */
  htmlLimitedBots: /TelegramBot|WhatsApp|facebookexternalhit|Twitterbot|Slackbot|Discordbot|LinkedInBot|vkShare|SkypeUriPreview|yandex|Googlebot|bingbot/i,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
