import { describe, expect, it, vi } from "vitest";
import { headers } from "next/headers";
import robots from "./robots";
import sitemap from "./sitemap";

vi.mock("next/headers", () => ({ headers: vi.fn() }));

function onHost(host: string) {
  vi.mocked(headers).mockResolvedValue(new Headers({ host }) as never);
}

describe("robots.txt and sitemap.xml, picked by host", () => {
  it.each(["joinus.flymind.ai", "joinus.flymind.ru"])(
    "point %s at its own origin",
    async (host) => {
      onHost(host);
      const origin = `https://${host}`;
      expect(await robots()).toEqual({
        rules: { userAgent: "*", allow: "/" },
        sitemap: `${origin}/sitemap.xml`,
        host: origin,
      });
      expect((await sitemap()).map((entry) => entry.url)).toEqual([`${origin}/`]);
    },
  );

  it("points any other host at the .ai origin", async () => {
    onHost("localhost:3000");
    expect((await robots()).host).toBe("https://joinus.flymind.ai");
    expect((await sitemap()).map((entry) => entry.url)).toEqual([
      "https://joinus.flymind.ai/",
    ]);
  });
});
