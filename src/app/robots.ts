import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { JOINUS_ORIGINS } from "@/lib/config";
import { joinusSite } from "@/lib/routing";

/** robots.txt of the origin the request came to. The whole site is crawlable. */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host") ?? "";
  const origin = JOINUS_ORIGINS[joinusSite(host)];
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
