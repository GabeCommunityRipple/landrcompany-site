import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/contact",
    "/schedule-a-service",
    "/landscaping-services",
    "/our-services31a031a8",
    "/locations",
    "/newpagecca054cb",
    "/newpage",
  ];
  const now = new Date();
  return paths.map((p) => ({
    url: `${SITE.url}${p === "/" ? "" : p}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
