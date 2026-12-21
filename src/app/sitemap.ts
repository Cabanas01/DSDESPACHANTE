import type { MetadataRoute } from "next";
import { COURSES } from "@/lib/courses";
import { SERVICES } from "@/lib/services";

const siteUrl = "https://dsdespachanteguaruja.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/cursos`, changeFrequency: "weekly", priority: 0.9 },
    ...SERVICES.map(({ slug }) => ({ url: `${siteUrl}/servicos/${slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...COURSES.map(({ id }) => ({ url: `${siteUrl}/cursos/${id}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
