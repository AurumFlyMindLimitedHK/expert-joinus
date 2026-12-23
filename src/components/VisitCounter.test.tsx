import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { VisitCounter } from "./VisitCounter";

const fetchMock = vi.fn(() => Promise.resolve(new Response()));

function openAt(origin: string) {
  vi.stubGlobal("location", { origin });
}

beforeEach(() => {
  fetchMock.mockClear();
  sessionStorage.clear();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("VisitCounter", () => {
  it.each([
    ["ai", "https://joinus.flymind.ai", "https://api.flymind.ai/analytics/joinus-visit"],
    ["ru", "https://joinus.flymind.ru", "https://api.flymind.ru/analytics/joinus-visit"],
  ] as const)("counts a visit to .%s on its own region's API", (site, origin, url) => {
    openAt(origin);
    render(<VisitCounter site={site} />);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(url, expect.objectContaining({ method: "POST" }));
  });

  it("counts a refresh in the same session once", () => {
    openAt("https://joinus.flymind.ru");
    render(<VisitCounter site="ru" />).unmount();
    render(<VisitCounter site="ru" />);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("still counts when storage is blocked", () => {
    openAt("https://joinus.flymind.ru");
    vi.stubGlobal("sessionStorage", {
      getItem: () => {
        throw new DOMException("blocked", "SecurityError");
      },
    });
    render(<VisitCounter site="ru" />);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("sends nothing from a local run", () => {
    openAt("http://localhost:3000");
    render(<VisitCounter site="ai" />);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
