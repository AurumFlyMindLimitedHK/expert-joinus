import { createTranslator } from "next-intl";
import type { Locale } from "@/lib/config";
import en from "@/messages/en.json";
import ru from "@/messages/ru.json";

/**
 * The page's copy. Server-only use: client components get their strings as props.
 *
 * Russian is the founder-approved source; English is a draft gated by JOINUS_EN_APPROVED and
 * must keep the same keys (enforced here and in copy.test.ts).
 */
const messages = { ru, en: en satisfies typeof ru };

export function joinusTranslator(locale: Locale) {
  return createTranslator({
    locale,
    messages: { joinus: messages[locale] },
    namespace: "joinus",
  });
}

export type JoinusT = ReturnType<typeof joinusTranslator>;
