// lib/site-config.ts
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://coastalsuitesw.vercel.app";

const withProtocol = /^https?:\/\//i.test(rawSiteUrl)
  ? rawSiteUrl
  : `https://${rawSiteUrl}`;

export const SITE_URL = withProtocol.replace(/\/+$/, "");

export const SITE_HOSTNAME = (() => {
  try {
    return new URL(SITE_URL).hostname.toLowerCase();
  } catch {
    return "";
  }
})();

export const IS_VERCEL_SUBDOMAIN = SITE_HOSTNAME.endsWith(".vercel.app");

/**
 * Master SEO/GEO/AEO indexing switch.
 * - false on local dev, Vercel preview/development deploys, and *.vercel.app
 * - Automatically true in production once NEXT_PUBLIC_SITE_URL uses your custom domain
 * - Set NEXT_PUBLIC_ALLOW_INDEXING=false in Vercel as a manual kill-switch
 */
export const ALLOW_INDEXING =
  process.env.NODE_ENV === "production" &&
  process.env.VERCEL_ENV !== "preview" &&
  process.env.VERCEL_ENV !== "development" &&
  !IS_VERCEL_SUBDOMAIN &&
  process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";