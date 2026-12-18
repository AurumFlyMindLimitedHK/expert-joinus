import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import ru from "@/messages/ru.json";
import en from "@/messages/en.json";

/**
 * The Russian copy is founder-approved and must not change without approval (designer's
 * README). These tests hold the page to the designer's package: every Russian string has to
 * appear verbatim in it. English is a draft translation and must mirror the Russian keys.
 */

type Messages = { [key: string]: string | Messages };

function leaves(messages: Messages, prefix = ""): [string, string][] {
  return Object.entries(messages).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "string" ? [[path, value]] : leaves(value, path);
  });
}

const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);

// Vitest runs from the project root.
const designPackage = ["site/index.html", "README.md"]
  .map((file) => readFileSync(join(process.cwd(), "design-reference", file), "utf8"))
  .join("\n");

describe("join-us copy", () => {
  const ruLeaves = leaves(ru);
  const enLeaves = leaves(en);

  it.each(ruLeaves)("keeps %s verbatim from the design", (_path, text) => {
    const rendered = text.replace("{message}", ru.reply.message);
    expect(designPackage).toContain(rendered);
  });

  it("has the same keys in English as in Russian", () => {
    expect(enLeaves.map(([path]) => path)).toEqual(ruLeaves.map(([path]) => path));
  });

  it.each(enLeaves)("translates %s with the same placeholders", (path, text) => {
    const ruText = ruLeaves.find(([p]) => p === path)?.[1] ?? "";
    expect(text.trim()).not.toBe("");
    expect(text).not.toMatch(/[А-Яа-яЁё]/);
    expect(placeholders(text)).toEqual(placeholders(ruText));
  });
});
