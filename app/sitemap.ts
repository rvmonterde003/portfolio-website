import type { MetadataRoute } from "next"
import { guides } from "@/lib/guides"
import { SITE } from "@/lib/site"
import { projects } from "@/lib/work"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/check", "/work", "/guides", "/contact"].map((path) => ({ url: `${SITE}${path || "/"}` })),
    ...projects.map(({ slug }) => ({ url: `${SITE}/work/${slug}` })),
    ...guides.map(({ slug, checked }) => ({ url: `${SITE}/guides/${slug}`, lastModified: checked })),
  ]
}
