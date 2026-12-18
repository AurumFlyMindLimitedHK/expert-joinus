import { describe, expect, it } from "vitest";
import { isJoinusSite, joinusSite, joinusTarget } from "./routing";

describe("joinusSite", () => {
  it.each([
    ["joinus.flymind.ru", "ru"],
    ["JOINUS.FLYMIND.RU:443", "ru"],
    ["joinus.flymind.ru.", "ru"],
    ["joinus.flymind.ai", "ai"],
    ["test.joinus.flymind.ai", "ai"],
    ["localhost:3000", "ai"],
    ["10.244.0.12:3000", "ai"],
  ])("maps %s to the %s origin", (host, site) => {
    expect(joinusSite(host)).toBe(site);
  });

  it("knows only the configured origins", () => {
    expect(isJoinusSite("ai")).toBe(true);
    expect(isJoinusSite("ru")).toBe(true);
    expect(isJoinusSite("en")).toBe(false);
    expect(isJoinusSite("toString")).toBe(false);
  });
});

describe("joinusTarget", () => {
  it("serves the Russian page at /, rendered for the host's origin", () => {
    expect(joinusTarget("/", "ai", false)).toEqual({
      type: "rewrite",
      pathname: "/ai/ru",
    });
    expect(joinusTarget("/", "ru", false)).toEqual({
      type: "rewrite",
      pathname: "/ru/ru",
    });
  });

  it("serves the English page at /en once the copy is approved", () => {
    expect(joinusTarget("/en", "ru", true)).toEqual({
      type: "rewrite",
      pathname: "/ru/en",
    });
  });

  it("sends /en home while the English copy is unapproved", () => {
    expect(joinusTarget("/en", "ai", false)).toEqual({
      type: "redirect",
      pathname: "/",
    });
  });

  it.each(["/ru", "/auth", "/ai/ru", "/ru/en", "/en/anything", "/pricing"])(
    "sends %s home",
    (path) => {
      expect(joinusTarget(path, "ai", true)).toEqual({
        type: "redirect",
        pathname: "/",
      });
    },
  );
});
