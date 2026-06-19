import { siteConfig } from "@/config/site"

export default function sitemap() {
  return ["/", "/about", "/services", "/appointment", "/testimonials", "/contact"].map((path) => ({
    url: `${siteConfig.siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }))
}
