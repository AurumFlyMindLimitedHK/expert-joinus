/**
 * Host-based routing. One app serves two public origins: `src/proxy.ts` maps every request onto
 * the internal `/[site]/[locale]` route, where `[site]` is the origin the page is rendered for, so
 * canonical and preview URLs are right on both regions. These are the pure decisions behind that;
 * see the tests next door.
 */
import { JOINUS_ORIGINS } from "./config";

export type JoinusSite = keyof typeof JOINUS_ORIGINS;

export const JOINUS_SITES = Object.keys(JOINUS_ORIGINS) as JoinusSite[];

export function isJoinusSite(value: string): value is JoinusSite {
  return Object.hasOwn(JOINUS_ORIGINS, value);
}

function hostname(host: string): string {
  return host.split(":")[0].toLowerCase().replace(/\.$/, "");
}

/** The origin a host belongs to: `.ru` hosts are the Russian region, every other host `.ai`. */
export function joinusSite(host: string): JoinusSite {
  return hostname(host).endsWith(".ru") ? "ru" : "ai";
}

export type JoinusTarget =
  | { type: "rewrite"; pathname: string }
  | { type: "redirect"; pathname: string };

/**
 * Where a public path goes. `/` is the Russian page and `/en` the English one, served only once
 * its copy is approved. Every other path, including the internal `/[site]/[locale]` routes
 * themselves, redirects home so the site has exactly one URL per page.
 */
export function joinusTarget(
  pathname: string,
  site: JoinusSite,
  enApproved: boolean,
): JoinusTarget {
  if (pathname === "/") return { type: "rewrite", pathname: `/${site}/ru` };
  if (pathname === "/en" && enApproved) {
    return { type: "rewrite", pathname: `/${site}/en` };
  }
  return { type: "redirect", pathname: "/" };
}
