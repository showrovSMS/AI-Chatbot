import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}/demo` }];
}
