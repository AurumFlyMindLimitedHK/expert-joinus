import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { JoinusPage } from "@/components/JoinusPage";
import { VisitCounter } from "@/components/VisitCounter";
import { joinusTranslator } from "@/components/i18n";
import { DEFAULT_LOCALE, JOINUS_EN_APPROVED, JOINUS_ORIGINS, LOCALES } from "@/lib/config";
import { isJoinusSite } from "@/lib/routing";

type Props = { params: Promise<{ site: string; locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, locale } = await params;
  if (!isJoinusSite(site) || !hasLocale(LOCALES, locale)) return {};
  const t = joinusTranslator(locale);

  // Public URLs on this origin: Russian at /, English at /en (see src/proxy.ts).
  const path = locale === DEFAULT_LOCALE ? "/" : `/${locale}`;
  const image = {
    url: "/og.jpg",
    width: 1200,
    height: 630,
    alt: t("hero.fanLabel"),
  };

  return {
    metadataBase: new URL(JOINUS_ORIGINS[site]),
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: {
      canonical: path,
      languages: JOINUS_EN_APPROVED
        ? { ru: "/", en: "/en", "x-default": "/" }
        : undefined,
    },
    openGraph: {
      type: "website",
      siteName: "Flymind Expert",
      url: path,
      locale: locale === "en" ? "en_US" : "ru_RU",
      title: t("meta.ogTitle"),
      description: t("meta.ogDescription"),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: t("meta.ogTitle"),
      description: t("meta.ogDescription"),
      images: [image],
    },
  };
}

export default async function JoinusRoute({ params }: Props) {
  const { site, locale } = await params;
  if (!isJoinusSite(site) || !hasLocale(LOCALES, locale)) notFound();
  return (
    <>
      <JoinusPage locale={locale} />
      <VisitCounter site={site} />
    </>
  );
}
