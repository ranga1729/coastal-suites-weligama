// app/robots.ts
import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, SITE_URL } from "@/lib/site-config";

const AI_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
];

const DISALLOWED_PATHS = [
  // Keeps bots away from API handlers and any future private .ics export URLs
  "/api/",
  // Prevents crawl noise and SSR hits on parameterized date/guest search URLs
  // while keeping the clean /calendar route indexable
  "/calendar?*",
];

export default function robots(): MetadataRoute.Robots {
  if (!ALLOW_INDEXING) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
      // Intentionally omit `sitemap` while on *.vercel.app
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
      {
        // Note: crawlers matched by a specific group ignore the "*" group,
        // so repeat DISALLOWED_PATHS explicitly here.
        userAgent: AI_CRAWLERS,
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}