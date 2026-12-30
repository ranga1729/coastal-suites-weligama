// app/sitemap.ts
import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, SITE_URL } from "@/lib/site-config";
// Uncomment once your real filenames in public/gallery/ are finalized:
// import { GalleryPhotos } from "@/data/gallery-data";

type StaticRouteEntry = {
  path: string;
  lastModified: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
  images?: string[];
};

const STATIC_ROUTES: StaticRouteEntry[] = [
  {
    path: "",
    lastModified: "2026-12-31",
    changeFrequency: "weekly",
    priority: 1.0,
    // Add your absolute hero/exterior photo URLs here once filenames are final
  },
  {
    path: "/suites", // Confirm app/suites/page.tsx exists before launch
    lastModified: "2026-12-31",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/calendar", // Confirmed active availability route
    lastModified: "2026-12-31",
    changeFrequency: "daily",
    priority: 0.85,
  },
  {
    path: "/gallery",
    lastModified: "2026-12-31",
    changeFrequency: "monthly",
    priority: 0.8,
    // Optional Google Image Sitemap boost (only enable once all files exist):
    // images: GalleryPhotos.map((photo) => `${SITE_URL}${photo.src}`),
  },
  {
    path: "/about", // Confirm app/about/page.tsx exists before launch
    lastModified: "2026-12-31",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/contact", // Confirm app/contact/page.tsx exists before launch
    lastModified: "2026-12-31",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/blog", // Confirm app/blog/page.tsx exists before launch
    lastModified: "2026-12-31",
    changeFrequency: "weekly",
    priority: 0.75,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!ALLOW_INDEXING) {
    return [];
  }

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.images?.length ? { images: route.images } : {}),
  }));

  // Future dynamic blog posts (keep commented until blog data exists):
  // const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
  //   url: `${SITE_URL}/blog/${post.slug}`,
  //   lastModified: post.updatedAt,
  //   changeFrequency: "monthly",
  //   priority: 0.7,
  // }));

  return staticEntries;
}