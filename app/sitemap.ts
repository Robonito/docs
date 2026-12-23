import type { MetadataRoute } from "next";
import { page_routes } from "@/lib/routes-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://docs.robonito.com";
  return [
    { url: base },
    ...page_routes.map(({ href }) => ({ url: `${base}/docs${href}` })),
  ];
}
