import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import ru from "@/messages/ru.json";
import { telegramUrl, whatsappUrl } from "./links";

// Vitest runs from the project root.
const design = readFileSync(
  join(process.cwd(), "design-reference/site/index.html"),
  "utf8",
);
const designHref = (host: string) =>
  design.match(new RegExp(`href="(https://${host}/[^"]+)"`))?.[1];

describe("messenger links", () => {
  it("builds the design's Telegram link from the ready-made message", () => {
    expect(telegramUrl(ru.reply.message)).toBe(designHref("t\\.me"));
  });

  it("builds the design's WhatsApp link from the ready-made message", () => {
    expect(whatsappUrl(ru.reply.message)).toBe(designHref("wa\\.me"));
  });

  it("percent-encodes characters encodeURIComponent leaves alone", () => {
    expect(telegramUrl("Hi! (test)*'")).toBe(
      "https://t.me/zvezdopadov?text=Hi%21%20%28test%29%2A%27",
    );
  });
});
