import { MetadataRoute } from "next"
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://cleanroom.example/", lastModified: new Date() },
    { url: "https://cleanroom.example/blog", lastModified: new Date() },
    { url: "https://cleanroom.example/whitepapers/provenance", lastModified: new Date() },
    { url: "https://cleanroom.example/whitepapers/synthetic", lastModified: new Date() },
  ]
}