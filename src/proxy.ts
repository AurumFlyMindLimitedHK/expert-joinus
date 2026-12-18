import { NextResponse, type NextRequest } from "next/server";
import { JOINUS_EN_APPROVED } from "./lib/config";
import { joinusSite, joinusTarget } from "./lib/routing";

/**
 * Every request is for the join-us site. The host picks the public origin (`.ru` hosts are the
 * Russian region, every other host, localhost included, the `.ai` one), and the path maps onto
 * the internal `/[site]/[locale]` route, prerendered for each origin. No locale detection: the
 * link decides the language.
 *
 * Redirects keep the query string, so UTM tags survive. Next rewrites same-origin
 * `Location` headers to relative ones, so this stays correct behind the ingress.
 */
export default function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? request.nextUrl.host;
  const target = joinusTarget(request.nextUrl.pathname, joinusSite(host), JOINUS_EN_APPROVED);
  const url = request.nextUrl.clone();
  url.pathname = target.pathname;
  return target.type === "rewrite"
    ? NextResponse.rewrite(url)
    : NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals and anything with a file extension (icons, robots.txt, og.jpg).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
