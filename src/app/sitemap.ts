import type { MetadataRoute } from "next";

const BASE_URL = "https://omkar-kallekar.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];
}

