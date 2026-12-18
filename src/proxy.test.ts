// @vitest-environment node
import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import proxy from "./proxy";

const request = (path: string, host: string) =>
  new NextRequest(`http://localhost:3000${path}`, { headers: { host } });

describe("proxy", () => {
  it("renders the home page for the host's own origin", () => {
    const ai = proxy(request("/", "joinus.flymind.ai"));
    const ru = proxy(request("/", "joinus.flymind.ru"));
    expect(ai.headers.get("x-middleware-rewrite")).toBe("http://localhost:3000/ai/ru");
    expect(ru.headers.get("x-middleware-rewrite")).toBe("http://localhost:3000/ru/ru");
  });

  it("serves the .ai origin on any other host, such as localhost", () => {
    const res = proxy(request("/", "localhost:3000"));
    expect(res.headers.get("x-middleware-rewrite")).toBe("http://localhost:3000/ai/ru");
  });

  it("redirects other paths home, keeping the query string", () => {
    const res = proxy(request("/en?utm_source=tg", "joinus.flymind.ru"));
    expect(res.status).toBe(307);
    expect(res.headers.get("location")).toBe("http://localhost:3000/?utm_source=tg");
  });
});
