/** Site address without the scheme, as printed on cards: "otkritki.vercel.app". */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "otkritki.vercel.app")
  .trim()
  .replace(/^https?:\/\//, "")
  .replace(/\/+$/, "");
