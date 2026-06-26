import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ohanapets.com.br";
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/passeios`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/hospedagem`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/banho-e-tosa`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contato`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/politica-de-privacidade`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/termos-de-uso`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
