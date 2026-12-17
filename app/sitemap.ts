import type { MetadataRoute } from "next";
import { brand } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: brand.siteUrl, lastModified: new Date() }];
}
