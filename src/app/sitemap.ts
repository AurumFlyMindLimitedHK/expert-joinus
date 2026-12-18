import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { JOINUS_EN_APPROVED, JOINUS_ORIGINS } from "@/lib/config";
import { joinusSite } from "@/lib/routing";

/** The sitemap of the origin the request came to: the Russian page, plus English once approved. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const host = (await headers()).get("host") ?? "";
  const origin = JOINUS_ORIGINS[joinusSite(host)];
  const ru = `${origin}/`;
  if (!JOINUS_EN_APPROVED) {
    return [{ url: ru, lastModified: now, changeFrequency: "weekly", priority: 1 }];
  }
  const en = `${origin}/en`;
  const alternates = { languages: { ru, en } };
  return [
    { url: ru, lastModified: now, changeFrequency: "weekly", priority: 1, alternates },
    { url: en, lastModified: now, changeFrequency: "weekly", priority: 0.9, alternates },
  ];
}
