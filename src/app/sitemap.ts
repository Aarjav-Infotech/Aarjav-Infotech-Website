import type { MetadataRoute } from "next";

import { canonicalUrl } from "@/lib/constants";
import { getSitemapEntries } from "@/lib/site-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return getSitemapEntries().map(({ path, lastModified }) => ({
    // Internal links to the home page use "/", so list it in the same form.
    url: path === "/" ? `${canonicalUrl(path)}/` : canonicalUrl(path),
    ...(lastModified && { lastModified }),
  }));
}
