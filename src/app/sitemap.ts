import type { MetadataRoute } from "next";
import { getFoods } from "@/lib/foods";
import { getGearCategories } from "@/lib/gear";
import { getPlants } from "@/lib/plants";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pawcompass.com";

  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/guides`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/gear`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/foods`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/plants`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/dog-ate-chocolate`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/tools/pet-age-calculator`, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${base}/tools/chocolate-toxicity-calculator`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    { url: `${base}/tools/food-portion-calculator`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tools/vaccine-timeline`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/guides/new-puppy-checklist`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/guides/new-kitten-checklist`, changeFrequency: "monthly", priority: 0.8 },
    ...getFoods().map((f) => ({
      url: `${base}/foods/${f.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getPlants().map((p) => ({
      url: `${base}/plants/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getGearCategories().map((c) => ({
      url: `${base}/gear/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
