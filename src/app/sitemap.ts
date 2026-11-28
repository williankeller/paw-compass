import type { MetadataRoute } from "next";
import { getFoods } from "@/lib/foods";
import { getGearCategories } from "@/lib/gear";
import { LOCALES, localizePath } from "@/lib/i18n";
import { getPlants } from "@/lib/plants";

type Page = { path: string; changeFrequency: "weekly" | "monthly"; priority: number };

/** One entry per page and locale, each listing its translations (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pawcompass.com";

  const pages: Page[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/about", changeFrequency: "monthly", priority: 0.4 },
    { path: "/guides", changeFrequency: "monthly", priority: 0.8 },
    { path: "/gear", changeFrequency: "monthly", priority: 0.7 },
    { path: "/foods", changeFrequency: "monthly", priority: 0.9 },
    { path: "/plants", changeFrequency: "monthly", priority: 0.9 },
    { path: "/dog-ate-chocolate", changeFrequency: "monthly", priority: 0.9 },
    { path: "/tools/pet-age-calculator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/tools/chocolate-toxicity-calculator", changeFrequency: "monthly", priority: 0.9 },
    { path: "/tools/food-portion-calculator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/tools/vaccine-timeline", changeFrequency: "monthly", priority: 0.8 },
    { path: "/guides/new-puppy-checklist", changeFrequency: "monthly", priority: 0.8 },
    { path: "/guides/new-kitten-checklist", changeFrequency: "monthly", priority: 0.8 },
    ...getFoods().map((f) => ({
      path: `/foods/${f.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getPlants().map((p) => ({
      path: `/plants/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getGearCategories().map((c) => ({
      path: `/gear/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const url = (path: string) => `${base}${path === "/" ? "/" : path}`;

  return pages.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: url(localizePath(locale, page.path)),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [l, url(localizePath(l, page.path))])),
      },
    })),
  );
}
