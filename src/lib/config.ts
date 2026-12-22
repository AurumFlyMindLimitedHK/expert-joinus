/**
 * Site settings for the join-us page (joinus.flymind.ai / joinus.flymind.ru).
 */

/** The page's languages. Russian is the default and the founder-approved source. */
export const LOCALES = ["ru", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ru";

/**
 * Public origins of the site, used for its canonical, Open Graph, robots and sitemap URLs. Both
 * are known up front, so every page is prerendered for each origin and the request host picks one
 * (src/lib/routing.ts): one image serves both regions, no build args.
 */
export const JOINUS_ORIGINS = {
  ai: "https://joinus.flymind.ai",
  ru: "https://joinus.flymind.ru",
} as const;

/** The FlyMind API that counts each origin's visits (VisitCounter); next.config.ts allows both. */
export const JOINUS_API = {
  ai: "https://api.flymind.ai",
  ru: "https://api.flymind.ru",
} as const;

/**
 * The English copy (src/messages/en.json) is a draft until the founder approves it. While false,
 * the English page is not built and /en redirects to the Russian page. Flip to true once approved.
 */
export const JOINUS_EN_APPROVED: boolean = false;
