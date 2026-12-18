/**
 * Telegram and WhatsApp links for the join-us page. Both carry the page's ready-made message,
 * so the visible text and the two links can't drift apart (the designer's README asked to
 * change them in three places; here there is one).
 */

const TELEGRAM_USER = "zvezdopadov";
const WHATSAPP_NUMBER = "79112559977";

/** RFC 3986 strict: encodeURIComponent plus `!'()*`, matching the design's links exactly. */
function encode(text: string): string {
  return encodeURIComponent(text).replace(
    /[!'()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

export function telegramUrl(message: string): string {
  return `https://t.me/${TELEGRAM_USER}?text=${encode(message)}`;
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encode(message)}`;
}
