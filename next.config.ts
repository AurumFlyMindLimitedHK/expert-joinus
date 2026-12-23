import type { NextConfig } from "next";
import { JOINUS_API } from "./src/lib/config";

/**
 * Baseline security headers applied to every route.
 *
 * `script-src` needs `'unsafe-inline'`: Next's App Router injects inline bootstrap/flight scripts
 * and the root layout runs a small pre-paint script, and none of them carries a nonce. The
 * Turbopack dev runtime also needs `'unsafe-eval'`. `connect-src` allows the FlyMind APIs, which
 * count the site's visits.
 *
 * TODO(CSP): tighten `script-src` with per-request nonces once the site adopts a nonce strategy,
 * and drop `'unsafe-inline'` from scripts.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob:",
  `connect-src 'self' ${Object.values(JOINUS_API).join(" ")}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  // The Docker image runs the self-contained server from .next/standalone.
  output: "standalone",
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
