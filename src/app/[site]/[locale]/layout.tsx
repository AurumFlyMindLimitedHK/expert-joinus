import type { Viewport } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { InlineScript } from "@/components/InlineScript";
import { DEFAULT_LOCALE, JOINUS_EN_APPROVED, LOCALES } from "@/lib/config";
import { isJoinusSite, JOINUS_SITES } from "@/lib/routing";
import "@/components/joinus.css";

/**
 * Root layout of the site. src/proxy.ts maps every public URL onto this route, with `[site]`
 * naming the public origin (joinus.flymind.ai / .ru). Every origin gets the Russian page;
 * English once its copy is approved.
 */
const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  // Brand green: the light value of --g in joinus.css.
  themeColor: "#1f8a55",
};

export const dynamicParams = false;

export function generateStaticParams() {
  const locales = JOINUS_EN_APPROVED ? LOCALES : [DEFAULT_LOCALE];
  return JOINUS_SITES.flatMap((site) => locales.map((locale) => ({ site, locale })));
}

export default async function JoinusLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ site: string; locale: string }>;
}) {
  const { site, locale } = await params;
  if (!isJoinusSite(site) || !hasLocale(LOCALES, locale)) notFound();

  // The script adds `js` to <html> before first paint; the scroll-reveal styles key off it,
  // so there is no flash of content that then hides and fades back in.
  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        <InlineScript html="document.documentElement.classList.add('js')" />
      </head>
      <body>{children}</body>
    </html>
  );
}
